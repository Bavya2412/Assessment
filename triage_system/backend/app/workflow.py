from typing import TypedDict, Dict, Any
from langgraph.graph import StateGraph, END
from app.agents import run_crewai_analysis
from app.rag import retrieve_context

class TriageState(TypedDict):
    symptoms: str
    medical_context: str
    clinical_notes: str
    urgency: str
    assigned_department: str
    needs_approval: bool
    status: str
    recommendations: str

def retrieve_node(state: TriageState):
    context = retrieve_context(state.get("symptoms", ""))
    return {"medical_context": context}

def analyze_node(state: TriageState):
    results = run_crewai_analysis(state.get("symptoms", ""), state.get("medical_context", ""))
    needs_approval = (results["urgency"] == "Critical")
    return {
        "clinical_notes": results["clinical_notes"],
        "urgency": results["urgency"],
        "assigned_department": results["department"],
        "needs_approval": needs_approval,
        "recommendations": results.get("recommendations", "")
    }

def route_decision(state: TriageState):
    if state.get("needs_approval"):
        return "human_approval"
    return "auto_schedule"

def auto_schedule_node(state: TriageState):
    return {"status": "Appointment Confirmed"}

def human_approval_node(state: TriageState):
    return {"status": "Pending Doctor Approval"}

workflow = StateGraph(TriageState)
workflow.add_node("retrieve", retrieve_node)
workflow.add_node("analyze", analyze_node)
workflow.add_node("auto_schedule", auto_schedule_node)
workflow.add_node("human_approval", human_approval_node)

workflow.set_entry_point("retrieve")
workflow.add_edge("retrieve", "analyze")
workflow.add_conditional_edges(
    "analyze",
    route_decision,
    {
        "auto_schedule": "auto_schedule",
        "human_approval": "human_approval"
    }
)
workflow.add_edge("auto_schedule", END)
workflow.add_edge("human_approval", END)

triage_graph = workflow.compile()

def run_triage_workflow(symptoms: str) -> Dict[str, Any]:
    final_state = triage_graph.invoke({"symptoms": symptoms})
    return final_state
