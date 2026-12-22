from pathlib import Path
import re

from app.config import get_settings


def create_text_file(filename: str, content: str) -> str:
    safe_name = Path(filename).name
    safe_name = re.sub(r"[^A-Za-z0-9._-]", "_", safe_name)
    if not safe_name:
        raise ValueError("A valid filename is required.")
    if not safe_name.lower().endswith((".txt", ".md")):
        safe_name += ".md"

    output_dir = get_settings().output_path.resolve()
    destination = (output_dir / safe_name).resolve()
    if output_dir not in destination.parents:
        raise ValueError("Invalid output path.")

    destination.write_text(content, encoding="utf-8")
    return str(destination)
