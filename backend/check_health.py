
import requests
try:
    response = requests.get("http://127.0.0.1:8000/health")
    if response.status_code == 200:
        print(f"✅ Server is running! Status: {response.json()}")
    else:
        print(f"❌ Server returned status: {response.status_code}")
except Exception as e:
    print(f"❌ Connection failed: {e}")
