import numpy as np
from typing import List
from openai import OpenAI
from app.config import Config
import os

class EmbeddingService:
    def __init__(self):
        self.client = OpenAI(
            api_key=Config.OPENAI_API_KEY,
            timeout=60.0
        )
        self.model = Config.EMBEDDING_MODEL
        self.local_chunks = []  # Store chunks locally for FAISS
        
        if not Config.USE_PINECONE:
            self._init_faiss()
    
    def _init_faiss(self):
        """Initialize FAISS for local vector storage"""
        try:
            import faiss
            self.faiss = faiss
            dimension = 1536  # OpenAI embedding dimension
            self.local_index = faiss.IndexFlatL2(dimension)
            self.vectors = []
        except ImportError:
            print("FAISS not available, using simple storage")
            self.local_index = None
    
    def get_embeddings(self, texts: List[str]) -> List[List[float]]:
        """Get embeddings for texts"""
        if not texts:
            return []
        try:
            response = self.client.embeddings.create(
                model=self.model,
                input=texts
            )
            embeddings = [item.embedding for item in response.data]
            return embeddings
        except Exception as e:
            print(f"Error getting embeddings: {e}")
            return []
    
    # Rest of the file remains the same...