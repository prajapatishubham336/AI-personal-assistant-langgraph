import csv
import io
from pathlib import Path

from docx import Document
from openpyxl import load_workbook
from pypdf import PdfReader


MAX_FILE_SIZE = 10 * 1024 * 1024

ALLOWED_EXTENSIONS = {
    ".pdf",
    ".docx",
    ".txt",
    ".csv",
    ".xlsx",
}


def extract_document_text(filename: str, file_bytes: bytes) -> str:
    extension = Path(filename).suffix.lower()

    if extension not in ALLOWED_EXTENSIONS:
        raise ValueError(
            "Unsupported file format. Upload PDF, DOCX, TXT, CSV or XLSX."
        )

    if not file_bytes:
        raise ValueError("The uploaded file is empty.")

    if len(file_bytes) > MAX_FILE_SIZE:
        raise ValueError("Maximum allowed file size is 10 MB.")

    try:
        if extension == ".pdf":
            reader = PdfReader(io.BytesIO(file_bytes))

            if reader.is_encrypted:
                raise ValueError("Password-protected PDFs are not supported.")

            pages = []
            for page in reader.pages:
                pages.append(page.extract_text() or "")

            text = "\n\n".join(pages)

        elif extension == ".docx":
            document = Document(io.BytesIO(file_bytes))
            paragraphs = [p.text for p in document.paragraphs]

            for table in document.tables:
                for row in table.rows:
                    paragraphs.append(
                        " | ".join(cell.text for cell in row.cells)
                    )

            text = "\n".join(paragraphs)

        elif extension == ".txt":
            text = file_bytes.decode("utf-8-sig")

        elif extension == ".csv":
            decoded = file_bytes.decode("utf-8-sig")
            rows = csv.reader(io.StringIO(decoded))
            text = "\n".join(
                " | ".join(row) for row in rows
            )

        elif extension == ".xlsx":
            workbook = load_workbook(
                io.BytesIO(file_bytes),
                read_only=True,
                data_only=True,
            )

            sections = []

            for worksheet in workbook.worksheets:
                sections.append(f"Sheet: {worksheet.title}")

                for row in worksheet.iter_rows(values_only=True):
                    values = [
                        str(value) if value is not None else ""
                        for value in row
                    ]

                    if any(values):
                        sections.append(" | ".join(values))

            workbook.close()
            text = "\n".join(sections)

        else:
            raise ValueError("Unsupported file format.")

    except ValueError:
        raise
    except Exception as exc:
        raise ValueError(
            f"Could not read the uploaded document: {exc}"
        ) from exc

    text = text.strip()

    if not text:
        raise ValueError(
            "No readable text was found in this document."
        )

    return text