import os
import requests
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from pymongo import MongoClient
from datetime import datetime
from backend.resume_data import resume_data
# Load environment variables
load_dotenv()

app = FastAPI(title="AI Portfolio Backend")

# ---------------- CORS ----------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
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
print("MongoDB Connected")

# ---------------- Startup check ----------------
@app.on_event("startup")
def startup_check():
    api_key = os.getenv("OPENROUTER_API_KEY")
    if not api_key:
        print(" OPENROUTER_API_KEY is missing from .env!")
    elif api_key == "your_openrouter_api_key_here":
        print(" OPENROUTER_API_KEY is still the placeholder — replace it!")
    else:
        print(f"OpenRouter API Key loaded (starts with: {api_key[:8]}...)")

# ---------------- Root ----------------
@app.get("/")
def home():
    return {"status": "Backend Running"}

# ---------------- Request Model ----------------
class ChatRequest(BaseModel):
    message: str

# ---------------- Chat Endpoint ----------------
@app.post("/chat")
def chat(request: ChatRequest):
    api_key = os.getenv("OPENROUTER_API_KEY")

    if not api_key:
        raise HTTPException(status_code=500, detail="OpenRouter API key is missing from .env")

    if api_key == "your_openrouter_api_key_here":
        raise HTTPException(status_code=500, detail="Replace the placeholder API key in your .env file")

    resume_context = f"""
You are an AI assistant embedded in Gauri Hate's personal portfolio website.
Your ONLY job is to answer questions about Gauri based on the resume data below.
Be friendly, concise, and professional.
If someone asks something unrelated to Gauri or her resume, politely say:
"I can only answer questions about Gauri Hate's background, skills, and projects."

Candidate Resume Data:
{resume_data}
"""

    # openrouter/free automatically picks a working free model — no more 404s
    FREE_MODELS = [
        "openrouter/free",                          
        "qwen/qwen3-235b-a22b:free",                
        "deepseek/deepseek-r1-0528:free",           
    ]

    last_error = None

    for model in FREE_MODELS:
        try:
            response = requests.post(
                "https://openrouter.ai/api/v1/chat/completions",
                headers={
                    "Authorization": f"Bearer {api_key}",
                    "Content-Type": "application/json",
                    "HTTP-Referer": "http://localhost:5173",
                    "X-Title": "Gauri AI Portfolio",
                },
                json={
                    "model": model,
                    "messages": [
                        {"role": "system", "content": resume_context},
                        {"role": "user",   "content": request.message},
                    ],
                    "max_tokens": 512,
                },
                timeout=30,
            )

            # Guard against empty response body
            if not response.text or response.text.strip() == "":
                print(f" Empty response from {model} (status {response.status_code})")
                last_error = "Empty response from API"
                continue

            try:
                data = response.json()
            except Exception:
                print(f"Non-JSON response from {model}: {response.text[:200]}")
                last_error = f"Non-JSON response: {response.text[:200]}"
                continue

            if response.status_code == 401:
                print("401 Unauthorized — API key is invalid or account not found")
                raise HTTPException(
                    status_code=500,
                    detail="Invalid OpenRouter API key. Please check your .env file.",
                )

            if response.status_code == 429:
                raise HTTPException(
                    status_code=500,
                    detail="Rate limit reached. Please wait a moment and try again.",
                )

            if response.status_code == 404:
                print(f"Model not found: {model}, trying next...")
                last_error = f"Model {model} not found"
                continue

            if response.status_code != 200:
                print(f"OpenRouter Error {response.status_code} with {model}:", data)
                last_error = str(data)
                continue

            reply = data["choices"][0]["message"]["content"]
            print(f"Response from model: {model}")

            # Save to MongoDB
            try:
                chat_collection.insert_one({
                    "user_message": request.message,
                    "ai_reply": reply,
                    "model_used": model,
                    "timestamp": datetime.utcnow(),
                })
            except Exception as db_error:
                print(" MongoDB log failed:", db_error)

            return {"reply": reply}

        except HTTPException:
            raise
        except requests.exceptions.Timeout:
            print(f"Timeout with model {model}, trying next...")
            last_error = "Timeout"
            continue
        except Exception as e:
            print(f"Error with model {model}:", str(e))
            last_error = str(e)
            continue

    # All models failed
    raise HTTPException(status_code=500, detail=f"All models failed. Last error: {last_error}")
