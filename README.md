# Nittany AI Student Society Chatbot

A comprehensive web application that helps students understand and inquire about the different opportunities offered by the Nittany AI Student Society at Penn State. The application features a React.js frontend with a Material-UI interface and a Python FastAPI backend with a RAG (Retrieval-Augmented Generation) pipeline powered by OpenAI.

## Features

### Frontend (React.js)
- **Modern UI/UX**: Clean, responsive design using Material-UI components
- **Navigation**: Easy navigation between different program pages
- **Program Information**: Detailed pages for each opportunity:
  - Machine Learning Bootcamp (Certification Program)
  - Leadership Academy (Leadership Development)
  - Nittany AI Challenge (Competition)
  - Nittany AI Advance (Internship Program)
- **Interactive Chatbot**: Floating chat interface with FAQ suggestions
- **Responsive Design**: Mobile-friendly interface

### Backend (Python FastAPI)
- **RAG Pipeline**: Retrieval-Augmented Generation using OpenAI
- **Web Scraping**: Automatic content extraction from the Nittany AI website
- **Vector Search**: FAISS-based similarity search for relevant information
- **Real-time Q&A**: Instant answers to student questions about programs
- **CORS Support**: Cross-origin resource sharing for frontend integration

## Tech Stack

### Frontend
- React.js 19.1.1
- React Router DOM 6.20.1
- Material-UI 5.15.0
- Axios 1.6.2

### Backend
- Python 3.8+
- FastAPI 0.104.1
- OpenAI API (GPT-4, text-embedding-ada-002)
- FAISS (Vector similarity search)
- BeautifulSoup4 (Web scraping)
- Uvicorn (ASGI server)

## Project Structure

```
naisspipeline/
├── backend/                 # Python FastAPI backend
│   ├── main.py             # FastAPI application
│   ├── rag_pipeline.py     # RAG implementation
│   ├── requirements.txt    # Python dependencies
│   ├── env_example.txt     # Environment variables template
│   └── README.md           # Backend documentation
├── src/                    # React frontend
│   ├── components/         # Reusable React components
│   │   ├── Navbar.js       # Navigation bar
│   │   ├── Chatbot.js      # Chat interface
│   │   └── OpportunityCard.js # Program cards
│   ├── pages/              # Page components
│   │   ├── HomePage.js     # Main landing page
│   │   ├── BootcampPage.js # ML Bootcamp details
│   │   ├── LeadershipPage.js # Leadership Academy details
│   │   ├── ChallengePage.js # AI Challenge details
│   │   └── AdvancePage.js  # AI Advance details
│   ├── App.js              # Main React app
│   └── index.js            # React entry point
├── package.json            # Node.js dependencies
└── README.md               # Project documentation
```

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- Python 3.8 or higher
- OpenAI API key

### Frontend Setup
1. Install Node.js dependencies:
   ```bash
   npm install
   ```

2. Start the React development server:
   ```bash
   npm start
   ```
   The frontend will be available at `http://localhost:3000`

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Set up environment variables:
   ```bash
   cp env_example.txt .env
   ```
   Edit `.env` and add your OpenAI API key:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   OPENAI_MODEL=gpt-4
   ```

4. Start the FastAPI server:
   ```bash
   python main.py
   ```
   The backend will be available at `http://localhost:8000`

## Usage

1. **Browse Programs**: Navigate through the different program pages to learn about each opportunity
2. **Ask Questions**: Use the floating chatbot to ask specific questions about programs, requirements, or events
3. **Quick Questions**: Click on FAQ chips for instant answers to common questions
4. **Detailed Information**: Each program page provides comprehensive details about curriculum, benefits, and application processes

## API Endpoints

- `GET /` - Root endpoint
- `GET /health` - Health check
- `POST /api/ask` - Ask a question to the chatbot

### Example API Usage:
```bash
curl -X POST "http://localhost:8000/api/ask" \
     -H "Content-Type: application/json" \
     -d '{"question": "What is the Machine Learning Bootcamp?"}'
```

## RAG Pipeline

The backend implements a sophisticated RAG pipeline:

1. **Data Ingestion**: Web scraping of the Nittany AI Student Society website
2. **Text Processing**: Chunking and cleaning of scraped content
3. **Embedding Generation**: OpenAI embeddings for semantic search
4. **Vector Storage**: FAISS index for efficient similarity search
5. **Query Processing**: Question embedding and context retrieval
6. **Answer Generation**: GPT-4 powered responses with retrieved context

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test both frontend and backend
5. Submit a pull request

## License

This project is developed for the Nittany AI Student Society at Penn State University.

## Contact

For questions about this application, contact the Nittany AI Alliance:
- Email: nittanyai@psu.edu
- Phone: 814-867-4893
- Address: 209A Eric J. Barron Innovation Hub, 123 S. Burrowes Street, State College, PA 16801
