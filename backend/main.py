import os
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, constr
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from typing import Annotated
from openai import AsyncOpenAI

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class SummarizeRequest(BaseModel):
    text: Annotated[str, constr(min_length=1, max_length=50000)]
    summary_length: str  # 'short' or 'medium'
    summary_format: str  # 'paragraph' only for MVP

class SummarizeResponse(BaseModel):
    summary: str
    summary_length: str
    summary_format: str

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
if not OPENAI_API_KEY:
    raise RuntimeError("OPENAI_API_KEY not set in environment.")
openai_client = AsyncOpenAI(api_key=OPENAI_API_KEY)

# GPT-4o context window is 128k tokens, but let's chunk at ~10k words for safety
MAX_CHUNK_WORDS = 10000

ROLE_PROMPT = (
    "You are an expert academic researcher and editor, skilled at distilling complex information into clear and concise summaries."
)
LENGTH_INSTRUCTIONS = {
    "short": "Generate a 1-2 sentence headline-style summary.",
    "medium": "Generate a concise paragraph summary that captures the main arguments, evidence, and conclusions.",
}
FORMAT_INSTRUCTIONS = {
    "paragraph": "Write the summary as a single, coherent paragraph.",
}
CONSTRAINTS = (
    "Do NOT include any information not present in the original text. "
    "Do NOT add your own opinions or interpretations. "
    "Ensure the summary is objective and factually accurate."
)

async def call_openai(messages):
    response = await openai_client.chat.completions.create(
        model="gpt-4o",
        messages=messages,
        max_tokens=512,
        temperature=0.3,
    )
    return response.choices[0].message.content.strip()

from fastapi import BackgroundTasks
import asyncio

def chunk_text(text, max_words=MAX_CHUNK_WORDS):
    words = text.split()
    if len(words) <= max_words:
        return [text]
    chunks = []
    for i in range(0, len(words), max_words):
        chunk = " ".join(words[i:i+max_words])
        chunks.append(chunk)
    return chunks

@app.post("/summarize", response_model=SummarizeResponse)
async def summarize(req: SummarizeRequest):
    if req.summary_length not in ["short", "medium"]:
        raise HTTPException(status_code=400, detail="Invalid summary_length")
    if req.summary_format != "paragraph":
        raise HTTPException(status_code=400, detail="Invalid summary_format")
    text = req.text.strip()
    if not text:
        raise HTTPException(status_code=400, detail="Text is empty")
    # Preprocessing: clean excessive whitespace
    text = " ".join(text.split())
    chunks = chunk_text(text)
    chunk_summaries = []
    for chunk in chunks:
        messages = [
            {"role": "system", "content": ROLE_PROMPT},
            {"role": "user", "content": f"Below is a text. {LENGTH_INSTRUCTIONS[req.summary_length]} {FORMAT_INSTRUCTIONS[req.summary_format]} {CONSTRAINTS}\n\nText:\n{chunk}"},
        ]
        summary = await call_openai(messages)
        chunk_summaries.append(summary)
    if len(chunk_summaries) == 1:
        final_summary = chunk_summaries[0]
    else:
        # Map-reduce: summarize the summaries
        combined = "\n\n".join(chunk_summaries)
        messages = [
            {"role": "system", "content": ROLE_PROMPT},
            {"role": "user", "content": f"Below are summaries of a long text. {LENGTH_INSTRUCTIONS[req.summary_length]} {FORMAT_INSTRUCTIONS[req.summary_format]} {CONSTRAINTS}\n\nSummaries:\n{combined}"},
        ]
        final_summary = await call_openai(messages)
    return SummarizeResponse(
        summary=final_summary,
        summary_length=req.summary_length,
        summary_format=req.summary_format,
    ) 