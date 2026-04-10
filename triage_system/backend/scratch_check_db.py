import sqlite3
import json

def check_db():
    try:
        conn = sqlite3.connect('triage.db')
        cursor = conn.cursor()
        
        # Check appointments
        cursor.execute("SELECT id, status, clinical_notes FROM appointments")
        rows = cursor.fetchall()
        
        errors = []
        for row in rows:
            if row[1].lower() in ['error', 'failed']:
                errors.append({
                    "id": row[0],
                    "status": row[1],
                    "notes": row[2]
                })
        
        print(json.dumps({
            "total_appointments": len(rows),
            "error_count": len(errors),
            "errors": errors
        }, indent=2))
        
        conn.close()
    except Exception as e:
        print(json.dumps({"error": str(e)}))

if __name__ == "__main__":
    check_db()
