from pydantic import BaseModel
from typing import List, Optional

class DocumentUpload(BaseModel):
    filename: str
    content: str

class QuestionRequest(BaseModel):
    question: str
    document_ids: Optional[List[str]] = None

class ChatResponse(BaseModel):
    answer: str
    sources: List[str]
    conversation_id: str

class Message(BaseModel):
    role: str
    content: str
    timestamp: str