import requests
from bs4 import BeautifulSoup
import openai
import os
import numpy as np
import faiss
from typing import List, Tuple, Dict
import json
from dotenv import load_dotenv

load_dotenv()

class RAGPipeline:
    def __init__(self):
        self.openai_client = openai.OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
        self.model = os.getenv("OPENAI_MODEL", "gpt-4")
        self.embedding_model = "text-embedding-ada-002"
        self.vector_store = None
        self.text_chunks = []
        self.chunk_metadata = []
        
        # Initialize the knowledge base
        self._initialize_knowledge_base()
    
    def _scrape_website(self) -> str:
        """Scrape the Nittany AI Student Society website"""
        url = "https://nittanyai.psu.edu/alliance-programs/nittany-ai-student-society/"
        
        try:
            response = requests.get(url)
            response.raise_for_status()
            
            soup = BeautifulSoup(response.content, 'html.parser')
            
            # Remove script and style elements
            for script in soup(["script", "style"]):
                script.decompose()
            
            # Extract text content
            text = soup.get_text()
            
            # Clean up whitespace
            lines = (line.strip() for line in text.splitlines())
            chunks = (phrase.strip() for line in lines for phrase in line.split("  "))
            text = ' '.join(chunk for chunk in chunks if chunk)
            
            return text
            
        except Exception as e:
            print(f"Error scraping website: {e}")
            # Return fallback content based on the provided website content
            return self._get_fallback_content()
    
    def _get_fallback_content(self) -> str:
        """Fallback content based on the provided website information"""
        return """
        Nittany AI Student Society
        
        Shaping tomorrow's tech leaders through the real-world application of AI innovation
        
        The Nittany AI Student Society is a community of Penn State students from technical and non-technical backgrounds who share a passion for innovation in AI and machine learning.
        
        The society partners with the Nittany AI Alliance to create opportunities for its members to develop technology and leadership skills by participating in:
        
        Certification programs, like an annual Leadership Academy and a Machine Learning Bootcamp, that can prepare students to use AI in traditional business and startup settings
        
        Real-world applications that allow students to engage in out-of-classroom learning that includes hands-on problem-solving, technical presentations, pitch competitions, and more
        
        Programs:
        - Nittany AI Inspire
        - Nittany AI Challenge
        - Nittany AI Advance
        - Nittany AI Student Society
        
        Nittany AI Student Society:
        - Leadership Academy
        - Machine Learning Bootcamp
        
        Upcoming Student Society Events:
        - IST Connections - August 27, 2025 - 10:00 am – 2:00 pm - 2nd Floor, Westgate Building
        - Student Involvement Fair - September 3, 2025 - 12:00 pm – 6:00 pm - HUB Lawn
        - Nittany AI Challenge Kick-off and Nittany AI Student Society General Body Meeting - September 4, 2025 - 6:00 pm – 8:00 pm - Eric J. Barron Innovation Hub – Room 603
        
        Contact Information:
        Nittany AI Alliance
        209A Eric J. Barron Innovation Hub
        123 S. Burrowes Street
        State College, PA 16801
        Phone: 814-867-4893
        Email: nittanyai@psu.edu
        """
    
    def _chunk_text(self, text: str, chunk_size: int = 1000, overlap: int = 200) -> List[str]:
        """Split text into overlapping chunks"""
        chunks = []
        start = 0
        
        while start < len(text):
            end = start + chunk_size
            chunk = text[start:end]
            chunks.append(chunk)
            start = end - overlap
            
            if start >= len(text):
                break
        
        return chunks
    
    def _get_embeddings(self, texts: List[str]) -> List[List[float]]:
        """Get embeddings for a list of texts"""
        embeddings = []
        
        for text in texts:
            try:
                response = self.openai_client.embeddings.create(
                    model=self.embedding_model,
                    input=text
                )
                embeddings.append(response.data[0].embedding)
            except Exception as e:
                print(f"Error getting embedding: {e}")
                # Use zero vector as fallback
                embeddings.append([0.0] * 1536)  # OpenAI ada-002 embedding dimension
        
        return embeddings
    
    def _create_vector_store(self, embeddings: List[List[float]]):
        """Create FAISS vector store"""
        embeddings_array = np.array(embeddings).astype('float32')
        dimension = embeddings_array.shape[1]
        
        # Create FAISS index
        self.vector_store = faiss.IndexFlatIP(dimension)  # Inner product for cosine similarity
        self.vector_store.add(embeddings_array)
    
    def _initialize_knowledge_base(self):
        """Initialize the knowledge base by scraping, chunking, and indexing"""
        print("Initializing knowledge base...")
        
        # Scrape website content
        content = self._scrape_website()
        
        # Chunk the content
        self.text_chunks = self._chunk_text(content)
        
        # Get embeddings for chunks
        print(f"Getting embeddings for {len(self.text_chunks)} chunks...")
        embeddings = self._get_embeddings(self.text_chunks)
        
        # Create vector store
        self._create_vector_store(embeddings)
        
        print("Knowledge base initialized successfully!")
    
    def _search_similar_chunks(self, query: str, top_k: int = 3) -> List[Tuple[int, float]]:
        """Search for similar chunks using vector similarity"""
        # Get query embedding
        query_embedding = self._get_embeddings([query])[0]
        query_vector = np.array([query_embedding]).astype('float32')
        
        # Search vector store
        scores, indices = self.vector_store.search(query_vector, top_k)
        
        # Return (index, score) pairs
        return list(zip(indices[0], scores[0]))
    
    def _construct_prompt(self, question: str, relevant_chunks: List[str]) -> str:
        """Construct prompt for the LLM"""
        context = "\n\n".join(relevant_chunks)
        
        prompt = f"""You are a helpful assistant for the Nittany AI Student Society at Penn State. Use the following information to answer the user's question. If the information is not available in the provided context, say so clearly.

Context:
{context}

Question: {question}

Answer:"""
        
        return prompt
    
    def get_answer(self, question: str) -> Tuple[str, List[str]]:
        """Get answer for a question using RAG pipeline"""
        # Search for relevant chunks
        similar_chunks = self._search_similar_chunks(question)
        
        # Get the actual text chunks
        relevant_chunks = []
        sources = []
        
        for idx, score in similar_chunks:
            if idx < len(self.text_chunks):
                relevant_chunks.append(self.text_chunks[idx])
                sources.append(f"Chunk {idx + 1} (similarity: {score:.3f})")
        
        # Construct prompt
        prompt = self._construct_prompt(question, relevant_chunks)
        
        try:
            # Get response from OpenAI
            response = self.openai_client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": "You are a helpful assistant for the Nittany AI Student Society. Provide accurate, helpful information about the society's programs and opportunities."},
                    {"role": "user", "content": prompt}
                ],
                max_tokens=500,
                temperature=0.3
            )
            
            answer = response.choices[0].message.content.strip()
            return answer, sources
            
        except Exception as e:
            print(f"Error getting LLM response: {e}")
            return "I apologize, but I'm having trouble processing your question right now. Please try again later.", []
