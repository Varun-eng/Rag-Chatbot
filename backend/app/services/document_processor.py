import hashlib
from typing import List, Tuple
from PyPDF2 import PdfReader
from langchain.text_splitter import RecursiveCharacterTextSplitter
import io

class DocumentProcessor:
    def __init__(self, chunk_size=1000, chunk_overlap=200):
        self.text_splitter = RecursiveCharacterTextSplitter(
            chunk_size=chunk_size,
            chunk_overlap=chunk_overlap,
            length_function=len,
            separators=["\n\n", "\n", " ", ""]
        )
    
    def extract_text_from_pdf(self, file_bytes: bytes) -> str:
        """Extract text from PDF file"""
        pdf_file = io.BytesIO(file_bytes)
        pdf_reader = PdfReader(pdf_file)
        text = ""
        for page in pdf_reader.pages:
            text += page.extract_text()
        return text
    
    def extract_text_from_txt(self, file_bytes: bytes) -> str:
        """Extract text from TXT file"""
        return file_bytes.decode('utf-8')
    
    def chunk_text(self, text: str) -> List[str]:
        """Split text into chunks"""
        chunks = self.text_splitter.split_text(text)
        return chunks
    
    def generate_document_id(self, filename: str) -> str:
        """Generate unique document ID"""
        return hashlib.md5(filename.encode()).hexdigest()[:16]
    
    def process_document(self, filename: str, file_bytes: bytes) -> Tuple[str, List[str]]:
        """Process document and return chunks"""
        if filename.endswith('.pdf'):
            text = self.extract_text_from_pdf(file_bytes)
        else:
            text = self.extract_text_from_txt(file_bytes)
        
        chunks = self.chunk_text(text)
        doc_id = self.generate_document_id(filename)
        
        return doc_id, chunks