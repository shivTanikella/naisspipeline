# Nittany AI Student Society Chatbot Backend

This is the backend API for the Nittany AI Student Society chatbot, built with FastAPI and implementing a RAG (Retrieval-Augmented Generation) pipeline.

## Features

- FastAPI web server with CORS support
- Web scraping of the Nittany AI Student Society website
- RAG pipeline with OpenAI embeddings and GPT-4
- Vector similarity search using FAISS
- Real-time question answering about Nittany AI programs

## Setup

1. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Set up environment variables:**
   - Copy `env_example.txt` to `.env`
   - Add your OpenAI API key:
     ```
     OPENAI_API_KEY=your_openai_api_key_here
     OPENAI_MODEL=gpt-4
     ```

3. **Run the server:**
   ```bash
   python main.py
   ```

The server will start on `http://localhost:8000`

## API Endpoints

- `GET /` - Root endpoint
- `GET /health` - Health check
- `POST /api/ask` - Ask a question to the chatbot

### Example usage:

```bash
curl -X POST "http://localhost:8000/api/ask" \
     -H "Content-Type: application/json" \
     -d '{"question": "What is the Leadership Academy?"}'
```

## Architecture

- **main.py**: FastAPI application with endpoints
- **rag_pipeline.py**: RAG pipeline implementation
  - Web scraping with BeautifulSoup
  - Text chunking and embedding generation
  - Vector similarity search with FAISS
  - OpenAI GPT-4 integration for answer generation
