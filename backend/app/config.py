import os
from dotenv import load_dotenv

load_dotenv()

class Config: 
    OPENAI_API_KEY = os.getenv("sk-proj-xXM_LNHe7U8BxtyAzein0Y62SL1-tk_2hXy1vqAjkRo88S9BJmLi_XlQ_S04IjqBbuEsVIRw8OT3BlbkFJtAB_TWpR5mysamyKa58ZwA7urzUEUFRvxGbIs3uqxn-ryY_TSTU0or_0eL4HKHndNXGSlb8aUAOPENAI_API_KEY")
    PINECONE_API_KEY = os.getenv("pcsk_5v1LAJ_6Kgh6TQDTNpV5rQPXEmcXdCQyLydfQnUWwHUfmRRD8ERVemqw2eiCJcSeYJLanZ")
    PINECONE_ENVIRONMENT = os.getenv("PINECONE_ENVIRONMENT", "gcp-starter")
    PINECONE_INDEX = os.getenv("https://rag-chatbot-95rf3fu.svc.aped-4627-b74a.pinecone.io", "rag-chatbot")
    
   
    EMBEDDING_MODEL = "text-embedding-ada-002"
    LLM_MODEL = "gpt-3.5-turbo"
    
    CHUNK_SIZE = 1000
    CHUNK_OVERLAP = 200
    
    USE_PINECONE = os.getenv("USE_PINECONE", "false").lower() == "true"