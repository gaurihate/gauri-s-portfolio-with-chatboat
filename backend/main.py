import os
import requests
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from pymongo import MongoClient
from datetime import datetime
from resume_data import resume_data

# Load environment variables
load_dotenv()

app = FastAPI(title="AI Portfolio Backend")

# ---------------- CORS ----------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Change in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------- MongoDB ----------------
mongo_uri = os.getenv("MONGO_URI")

if not mongo_uri:
    raise Exception("MONGO_URI not found in .env")

client = MongoClient(mongo_uri)
db = client["portfolio_ai"]
chat_collection = db["chat_logs"]

print("✅ MongoDB Connected")

# ---------------- Root ----------------
@app.get("/")
def home():
    return {"status": "Backend Running 🚀"}


# ---------------- Request Model ----------------
class ChatRequest(BaseModel):
    message: str


# ---------------- Chat Endpoint ----------------
@app.post("/chat")
def chat(request: ChatRequest):
    api_key = os.getenv("OPENROUTER_API_KEY")

    if not api_key:
        raise HTTPException(status_code=500, detail="API Key Missing")

    resume_context = f"""
You are an AI assistant for Gauri Hate's portfolio website.
Only answer using the candidate data below.
If question is unrelated, politely refuse.

Candidate Resume Data:
{resume_data}
"""

    try:
        response = requests.post(
            "https://openrouter.ai/api/v1/chat/completions",
            headers={
                "Authorization": f"Bearer {api_key}",
                "Content-Type": "application/json",
                "HTTP-Referer": "http://localhost:5173",
                "X-Title": "Gauri AI Portfolio"
            },
            json={
                # ✅ Working Model (No :free)
                "model": "mistralai/mistral-7b-instruct",
                "messages": [
                    {"role": "system", "content": resume_context},
                    {"role": "user", "content": request.message}
                ]
            }
        )

        data = response.json()

        if response.status_code != 200:
            print("❌ OpenRouter Error:", data)
            raise HTTPException(status_code=500, detail=data)

        reply = data["choices"][0]["message"]["content"]

        # Save chat to MongoDB
        chat_collection.insert_one({
            "user_message": request.message,
            "ai_reply": reply,
            "timestamp": datetime.utcnow()
        })

        return {"reply": reply}

    except Exception as e:
        print("❌ Chat Error:", str(e))
        raise HTTPException(status_code=500, detail=str(e))