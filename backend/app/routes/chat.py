from fastapi import APIRouter, HTTPException
from app.models.chat import QuestionRequest, ChatResponse
from app.services.rag_chain import RAGChain
import uuid
from datetime import datetime

router = APIRouter(prefix="/api/chat", tags=["chat"])
rag_chain = RAGChain()

# Store conversation history
conversations = {}

@router.post("/ask", response_model=ChatResponse)
async def ask_question(request: QuestionRequest):
    """Ask a question about uploaded documents"""
    try:
        # Generate answer using RAG
        result = rag_chain.answer_question(request.question)
        
        conversation_id = str(uuid.uuid4())
        
        # Store conversation
        conversations[conversation_id] = {
            "question": request.question,
            "answer": result["answer"],
            "timestamp": datetime.now().isoformat(),
            "sources": result["sources"]
        }
        
        return ChatResponse(
            answer=result["answer"],
            sources=result["sources"],
            conversation_id=conversation_id
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/history/{conversation_id}")
async def get_conversation(conversation_id: str):
    """Get conversation history"""
    if conversation_id in conversations:
        return conversations[conversation_id]
    raise HTTPException(status_code=404, detail="Conversation not found")