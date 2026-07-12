from fastapi import APIRouter, UploadFile, File, HTTPException
from typing import List
from app.services.document_processor import DocumentProcessor

router = APIRouter(prefix="/api/documents", tags=["documents"])
processor = DocumentProcessor()

# Global store for document chunks (in production, use a proper database)
document_store = {}

@router.post("/upload")
async def upload_document(file: UploadFile = File(...)):
    """Upload and process a document"""
    try:
        # Read file
        content = await file.read()
        
        # Process document
        doc_id, chunks = processor.process_document(file.filename, content)
        
        # Store chunks
        document_store[doc_id] = {
            "filename": file.filename,
            "chunks": chunks,
            "size": len(content)
        }
        
        return {
            "message": "Document uploaded successfully",
            "document_id": doc_id,
            "filename": file.filename,
            "chunks_count": len(chunks)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/list")
async def list_documents():
    """List all uploaded documents"""
    return {
        "documents": [
            {"id": doc_id, "filename": data["filename"], "chunks": len(data["chunks"])}
            for doc_id, data in document_store.items()
        ]
    }

@router.delete("/{document_id}")
async def delete_document(document_id: str):
    """Delete a document"""
    if document_id in document_store:
        del document_store[document_id]
        return {"message": "Document deleted successfully"}
    raise HTTPException(status_code=404, detail="Document not found")