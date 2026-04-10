"""
Multi-agent triage logic implemented using LangChain chains.
Three agents mirroring the original CrewAI design:
  1. Clinical Symptom Analyzer
  2. Urgency Evaluator
  3. Specialist Router
"""
import os
from dotenv import load_dotenv
from langchain_openai import ChatOpenAI
from langchain_core.prompts import ChatPromptTemplate
from typing import Dict

load_dotenv()

def _get_llm() -> ChatOpenAI:
    return ChatOpenAI(
        model="gpt-4o-mini",
        temperature=0,
        openai_api_key=os.getenv("OPENAI_API_KEY")
    )


# ── Agent 1: Clinical Symptom Analyzer ──────────────────────────────────────

ANALYZER_PROMPT = ChatPromptTemplate.from_messages([
    ("system",
     "You are an experienced triage nurse assistant AI. "
     "Analyze the patient's symptoms thoroughly and identify possible underlying conditions and immediate clinical risks. "
     "Use the provided medical context if relevant. "
     "Output a concise clinical summary in 2-4 sentences."),
    ("human",
     "Patient Symptoms: {symptoms}\n\nMedical Context: {medical_context}")
])

def run_symptom_analyzer(symptoms: str, medical_context: str) -> str:
    llm = _get_llm()
    chain = ANALYZER_PROMPT | llm
    result = chain.invoke({"symptoms": symptoms, "medical_context": medical_context})
    return result.content


# ── Agent 2: Urgency Evaluator ───────────────────────────────────────────────

URGENCY_PROMPT = ChatPromptTemplate.from_messages([
    ("system",
     "You are a clinical triage prioritization specialist. "
     "Based on the clinical summary provided, classify the urgency into EXACTLY one of: Low, Medium, or Critical. "
     "Rules:\n"
     "- Critical: life-threatening conditions (stroke, heart attack, severe allergic reaction, etc.)\n"
     "- Medium: significant symptoms needing same-day or next-day care\n"
     "- Low: minor ailments manageable at home or routine appointment\n"
     "Respond with ONLY the single word: Low, Medium, or Critical. No other text."),
    ("human", "Clinical Summary: {clinical_notes}")
])

def run_urgency_evaluator(clinical_notes: str) -> str:
    llm = _get_llm()
    chain = URGENCY_PROMPT | llm
    result = chain.invoke({"clinical_notes": clinical_notes})
    text = result.content.strip()
    for level in ["Critical", "Medium", "Low"]:
        if level.lower() in text.lower():
            return level
    return "Medium"  # safe default


# ── Agent 3: Specialist Router ───────────────────────────────────────────────

ROUTER_PROMPT = ChatPromptTemplate.from_messages([
    ("system",
     "You are a hospital patient coordinator. "
     "Based on the clinical summary, recommend the most appropriate specialist department. "
     "You MUST choose EXACTLY one from: Cardiology, Neurology, General Medicine, Orthopedics, Dermatology. "
     "Respond with ONLY the department name. No other text."),
    ("human", "Clinical Summary: {clinical_notes}")
])

def run_specialist_router(clinical_notes: str) -> str:
    llm = _get_llm()
    chain = ROUTER_PROMPT | llm
    result = chain.invoke({"clinical_notes": clinical_notes})
    text = result.content.strip()
    for dept in ["Cardiology", "Neurology", "General Medicine", "Orthopedics", "Dermatology"]:
        if dept.lower() in text.lower():
            return dept
    return "General Medicine"  # safe default


# ── Agent 4: Recovery Advisor ───────────────────────────────────────────────

RECOVERY_PROMPT = ChatPromptTemplate.from_messages([
    ("system",
     "You are a helpful nursing assistant. Based on this clinical summary and urgency level, provide brief patient instructions. "
     "If Urgency is 'Low': provide 2-3 bullet points for simple home recovery steps and tell them they do not necessarily need an appointment right away. "
     "If Urgency is 'Medium': provide 2-3 bullet points for temporary relief steps and explicitly state whether they should avail a routine appointment or observe for 24 hours. "
     "Do not provide advice for Critical cases. Be extremely concise and always format recommendations as bullet points."
    ),
    ("human", "Clinical Summary: {clinical_notes}\nUrgency: {urgency}")
])

def run_recovery_advisor(clinical_notes: str, urgency: str) -> str:
    if urgency == "Critical":
        return ""
    llm = _get_llm()
    chain = RECOVERY_PROMPT | llm
    result = chain.invoke({"clinical_notes": clinical_notes, "urgency": urgency})
    return "\n\nRecommendation:\n" + result.content.strip()

# ── Orchestrator ─────────────────────────────────────────────────────────────

def run_crewai_analysis(symptoms: str, medical_context: str) -> Dict[str, str]:
    """
    Runs the agents and returns a unified result dict.
    Mirrors the original CrewAI interface expected by workflow.py.
    """
    clinical_notes = run_symptom_analyzer(symptoms, medical_context)
    urgency = run_urgency_evaluator(clinical_notes)
    department = run_specialist_router(clinical_notes)
    
    recovery_advice = run_recovery_advisor(clinical_notes, urgency)

    return {
        "clinical_notes": clinical_notes,
        "urgency": urgency,
        "department": department,
        "recommendations": recovery_advice
    }
