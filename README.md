# AI-Powered Content Summarizer

A full-stack web application that uses AI to summarize various types of content including text, articles, and documents.

## 🚀 Features

- **AI-Powered Summarization**: Intelligent content summarization using advanced AI models
- **Modern Web Interface**: Clean, responsive React frontend with Tailwind CSS
- **FastAPI Backend**: High-performance Python backend with automatic API documentation
- **Real-time Processing**: Quick summarization with progress indicators
- **Multiple Content Types**: Support for various input formats

## 🏗️ Project Structure

```
├── summarizer-frontend/     # React frontend application
│   ├── src/                # Source code
│   ├── public/             # Public assets
│   ├── package.json        # Frontend dependencies
│   └── README.md           # Frontend documentation
├── backend/                # FastAPI backend application
│   ├── main.py            # Main application file
│   ├── requirements.txt    # Python dependencies
│   └── README.md          # Backend documentation
├── .gitignore             # Git ignore rules
└── README.md              # This file
```

## 🛠️ Technology Stack

### Frontend
- **React**: Modern JavaScript library for building user interfaces
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Vite**: Fast build tool and development server

### Backend
- **FastAPI**: Modern, fast web framework for building APIs with Python
- **Python 3.8+**: Core programming language
- **Uvicorn**: ASGI server for running FastAPI applications

## 📋 Prerequisites

- Node.js 16+ and npm
- Python 3.8+
- Git

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-github-repo-url>
cd "AI powered content - summarizer"
```

### 2. Frontend Setup

```bash
cd summarizer-frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`

### 3. Backend Setup

```bash
cd backend
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload
```

The backend API will be available at `http://localhost:8000`
API documentation will be available at `http://localhost:8000/docs`

## 📚 API Endpoints

- `POST /summarize`: Summarize content using AI
- `GET /health`: Health check endpoint
- `GET /docs`: Interactive API documentation (Swagger UI)

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the backend directory:

```env
API_KEY=your_ai_api_key_here
MODEL_NAME=your_preferred_model
```

## 🧪 Testing

### Frontend Tests
```bash
cd summarizer-frontend
npm test
```

### Backend Tests
```bash
cd backend
python -m pytest
```

## 📦 Building for Production

### Frontend Build
```bash
cd summarizer-frontend
npm run build
```

### Backend Deployment
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- OpenAI for AI models and APIs
- FastAPI community for the excellent web framework
- React team for the amazing frontend library

## 📞 Support

If you have any questions or need help, please open an issue on GitHub or contact the development team.

---

**Note**: Make sure to replace `<your-github-repo-url>` with your actual GitHub repository URL once you create it.
