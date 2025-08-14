# AI-Powered Content Summarizer Backend

This is the FastAPI backend for the AI-Powered Content Summarizer MVP.

## Setup

1. Create and activate a virtual environment:
   ```powershell
   python -m venv venv
   .\venv\Scripts\activate
   ```

2. Install dependencies:
   ```powershell
   pip install -r requirements.txt
   ```

3. Set up environment variables:
   - Copy `.env.example` to `.env` and add your OpenAI API key.

## Running the Server

```powershell
uvicorn main:app --reload
```

The API will be available at `http://localhost:8000`.

## Endpoint

- `POST /summarize`
  - Request JSON: `{ "text": "...", "summary_length": "short|medium", "summary_format": "paragraph" }`
  - Response JSON: `{ "summary": "...", "summary_length": "...", "summary_format": "..." }` 