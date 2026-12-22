
const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000";

export type ChatAttachment = {
  file_name: string;
  extracted_text: string;
};

export type ChatResult = {
  answer: string;
  spoken_response: string;
  intent: string;
  thread_id: string;
  language?: string;
};

export async function uploadFile(file: File): Promise<ChatAttachment> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_URL}/api/files/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.detail ?? `Upload failed: ${response.status}`);
  }

  const result = await response.json();

  return {
    file_name: result.file_name,
    extracted_text: result.extracted_text,
  };
}

export async function sendMessage(
  message: string,
  threadId: string,
  attachments: ChatAttachment[] = [],
): Promise<ChatResult> {
  const response = await fetch(`${API_URL}/api/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      message,
      thread_id: threadId,
      user_name: "Shubham",
      attachments,
    }),
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(
      body.detail ?? "The assistant could not process this request.",
    );
  }

  return response.json();
}
