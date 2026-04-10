import os
from dotenv import load_dotenv
from app.workflow import run_triage_workflow

load_dotenv()

def test():
    symptoms = "I have a severe headache and blurred vision for the last 2 hours."
    print(f"Testing symptoms: {symptoms}")
    try:
        result = run_triage_workflow(symptoms)
        print("Workflow result:")
        print(result)
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test()
