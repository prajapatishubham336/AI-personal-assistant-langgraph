
from pydantic import BaseModel, Field


class AttachmentContext(BaseModel):
    file_name: str = Field(min_length=1, max_length=255)
    extracted_text: str = Field(min_length=1, max_length=100000)


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=20000)
    thread_id: str = Field(
        default="shubham-default",
        min_length=1,
        max_length=128,
    )
    user_name: str = Field(default="Shubham", max_length=80)
    attachments: list[AttachmentContext] = Field(
        default_factory=list,
        max_length=5,
    )


class ChatResponse(BaseModel):
    answer: str
    spoken_response: str
    intent: str
    thread_id: str
    language: str = "auto"


class HealthResponse(BaseModel):
    status: str
    app: str
    groq_configured: bool
    pinecone_memory_enabled: bool
