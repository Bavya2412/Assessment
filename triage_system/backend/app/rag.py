import os
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_chroma import Chroma
from langchain_openai import OpenAIEmbeddings
from langchain_core.documents import Document

PERSIST_DIRECTORY = "./chroma_db"

def initialize_rag(texts: list[str] = None):
    embeddings = OpenAIEmbeddings()
    if texts:
        docs = [Document(page_content=t) for t in texts]
        text_splitter = RecursiveCharacterTextSplitter(chunk_size=500, chunk_overlap=50)
        splits = text_splitter.split_documents(docs)
        vectorstore = Chroma.from_documents(
            documents=splits,
            embedding=embeddings,
            persist_directory=PERSIST_DIRECTORY
        )
        return vectorstore
    else:
        return Chroma(persist_directory=PERSIST_DIRECTORY, embedding_function=embeddings)

def retrieve_context(query: str, k: int = 2) -> str:
    try:
        vectorstore = initialize_rag()
        docs = vectorstore.similarity_search(query, k=k)
        return "\n".join([d.page_content for d in docs])
    except Exception as e:
        print(f"RAG retrieval error: {e}")
        return "No specific medical database context found. Default guidelines apply."

def bootstrap_dummy_rag():
    if not os.path.exists(PERSIST_DIRECTORY):
        dummy_texts = [
            "Cardiology Guideline: Chest pain radiating to the left arm coupled with shortness of breath is a Critical indicator of a myocardial infarction. Immediate escalation required.",
            "Dermatology FAQ: Mild rash, itching without swelling of face or throat is considered a Low urgency symptom, treatable with antihistamines at home.",
            "Neurology Standard: Sudden severe headache, confusion, or numbness on one side of the body signifies a possible stroke. This is a Critical emergency requiring immediate escalation.",
            "General Medicine: A low-grade fever with a mild cough and runny nose is generally Low to Medium urgency, typical of a viral upper respiratory infection.",
            "Orthopedics: Joint swelling and pain after a fall is a Medium urgency symptom requiring an X-ray to rule out fractures.",
            "Cardiology: Palpitations with dizziness and shortness of breath may indicate arrhythmia - categorized as Medium to Critical urgency depending on severity.",
            "Dermatology: Severe allergic reaction with swollen lips/throat or difficulty breathing is a Critical emergency — anaphylaxis protocol required.",
        ]
        initialize_rag(dummy_texts)
        print("[OK] ChromaDB bootstrapped with dummy medical guidelines.")
    else:
        print("[OK] ChromaDB already exists, skipping bootstrap.")
