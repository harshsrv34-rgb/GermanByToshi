import os
from dotenv import load_dotenv
import requests

load_dotenv()

ACCOUNT_ID = os.getenv("CLOUDFLARE_ACCOUNT_ID")
API_TOKEN = os.getenv("CLOUDFLARE_API_TOKEN")

print("🔍 Testing Cloudflare Stream API Connection...")
print(f"📊 Account ID: {ACCOUNT_ID}")
print(f"🔑 Token (first 20 chars): {API_TOKEN[:20] if API_TOKEN else 'NOT FOUND'}...")

if not ACCOUNT_ID or not API_TOKEN:
    print("❌ ERROR: Missing credentials in .env file!")
    exit(1)

url = f"https://api.cloudflare.com/client/v4/accounts/{ACCOUNT_ID}/stream"

headers = {
    "Authorization": f"Bearer {API_TOKEN}",
    "Content-Type": "application/json"
}

try:
    response = requests.get(url, headers=headers)
    
    print(f"\n📡 Response Status Code: {response.status_code}")
    
    if response.status_code == 200:
        data = response.json()
        print("✅ SUCCESS! Token is valid and working!")
        print(f"📹 Videos in your account: {len(data.get('result', []))}")
        print(f"🎬 Ready to upload videos!")
    else:
        print(f"❌ ERROR: Status {response.status_code}")
        print(f"Response: {response.text}")
        
except Exception as e:
    print(f"❌ Connection Error: {e}")
