from openai import OpenAI
from app.config import Config
from app.services.embeddings import EmbeddingService
from typing import List

class RAGChain:
    def __init__(self):
        # Initialize OpenAI client
        self.client = OpenAI(
            api_key=Config.OPENAI_API_KEY,
            timeout=60.0  # Add timeout to avoid hanging
        )
        self.embedding_service = EmbeddingService()
        self.model = Config.LLM_MODEL
    
    def generate_answer(self, question: str, context_chunks: List[str]) -> str:
        """Generate answer using retrieved context"""
        
        # Prepare context
        context = "\n\n".join(context_chunks) if context_chunks else "No context available."
        
        # System prompt for RAG
        system_prompt = """You are a helpful assistant that answers questions based on the provided context. 
        Follow these rules:
        1. Only answer based on the given context
        2. If the answer isn't in the context, say "I cannot find this information in the provided documents"
        3. Be concise and accurate
        4. Cite relevant parts of the context when appropriate
        """
        
        user_prompt = f"""Context from documents:
        {context}
        
        Question: {question}
        
        Please provide a clear answer based only on the context above."""
        
        try:
            # Call OpenAI API
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                temperature=0.3,
                max_tokens=500
            )
            
            return response.choices[0].message.content
        except Exception as e:
            print(f"Error generating answer: {e}")
            return f"Error generating answer: {str(e)}"
    
    def answer_question(self, question: str) -> dict:
        """Complete RAG pipeline: retrieve and generate"""
        # Retrieve relevant chunks
        relevant_chunks = self.embedding_service.similarity_search(question, k=4)
        
        if not relevant_chunks:
            return {
                "answer": "No relevant documents found. Please upload some documents first.",
                "sources": []
            }
        
        # Generate answer
        answer = self.generate_answer(question, relevant_chunks)
        
        return {
            "answer": answer,
            "sources": relevant_chunks[:2]  # Return top 2 sources for citation
        }