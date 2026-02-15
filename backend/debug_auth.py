
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_manual():
    print("Sending Register Request...")
    payload = {
        "email": "manualtest@example.com",
        "password": "password123",
        "full_name": "Manual Test"
    }
    print(f"Payload: {payload}")
    response = client.post("/api/auth/register", json=payload)
    print(f"Status: {response.status_code}")
    print(f"Response: {response.text}")

if __name__ == "__main__":
    test_manual()
