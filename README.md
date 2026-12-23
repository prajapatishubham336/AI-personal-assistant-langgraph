# AI-personal-assistant-langgraph
An intelligent AI Personal Assistant powered by LangGraph and Groq, featuring autonomous task execution, multi-agent workflows, document analysis, web research, voice interaction, and web &amp; desktop interfaces.


# 🤖 AI Personal Assistant

### Your Intelligent AI Assistant — Think, Research, Create & Execute.

An intelligent, multi-agent AI personal assistant designed to understand natural language requests, plan complex tasks, coordinate specialized agents, analyze documents, perform research, generate projects, and execute workflows through web and desktop interfaces.

![Python](https://img.shields.io/badge/Python-3.11-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![LangGraph](https://img.shields.io/badge/LangGraph-Agent_Workflows-8A2BE2?style=for-the-badge)
![Groq](https://img.shields.io/badge/Groq-LLM-F55036?style=for-the-badge)
![Pinecone](https://img.shields.io/badge/Pinecone-Vector_Database-00A98F?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-Frontend-000000?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Development-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Electron](https://img.shields.io/badge/Electron-Desktop-47848F?style=for-the-badge&logo=electron&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Containerized-2496ED?style=for-the-badge&logo=docker&logoColor=white)

**GitHub Repository:** [AI Personal Assistant](https://github.com/prajapatishubham336/AI-personal-assistant-langgraph)

<img width="1348" height="641" alt="image" src="https://github.com/user-attachments/assets/5b6e253d-e26b-499e-9c90-3928e838a1ba" />

---

## 📌 Overview

**AI Personal Assistant** is an intelligent, multi-purpose AI platform designed to go beyond traditional chatbot functionality.

Unlike a basic chatbot that only responds to questions, this platform is designed to understand user requirements, break complex requests into smaller tasks, select suitable AI agents, and execute workflows to deliver useful results.

The assistant can help users with a wide range of activities, including AI research, technical explanations, software project development, code generation, debugging, document creation, file analysis, and other productivity tasks.

Powered by **Groq, LangGraph, and Pinecone**, the platform combines large language models, agent-based orchestration, and vector-based knowledge retrieval.

It is designed to provide a unified experience through both **Web and Desktop applications**, with voice interaction and multilingual communication.

The ultimate goal is to build an AI assistant that does not simply answer questions but helps users get their work done.

## ✨ Key Features

### 🤖 Intelligent AI Assistant
- Natural language conversations.
- Context-aware responses.
- Understands different types of user requests.
- Supports English, Hindi, and Hinglish.
- Helps with technical and non-technical tasks.

### ⚡ Autonomous Task Execution
- Understands complex user requirements.
- Breaks tasks into manageable steps.
- Selects appropriate agents and tools.
- Coordinates multi-step workflows.
- Delivers completed results.

### 🧠 Multi-Agent Architecture
- Specialized AI agents.
- Intelligent task routing.
- Agent-based workflow orchestration.
- Modular and extensible architecture.
- Centralized task management through LangGraph.

### 🔍 AI Research
- Research and information gathering.
- Topic analysis and explanations.
- Structured research summaries.
- Current information retrieval through supported tools.

### 💻 AI Development Assistant
- Generate software project structures.
- Write and explain code.
- Debug programming errors.
- Review existing code.
- Help with backend and frontend development.
- Generate technical documentation.

### 📄 Document Intelligence
- Upload supported documents.
- Extract and analyze document content.
- Answer questions about uploaded files.
- Generate structured reports.
- Assist with document-based research.

### 🎙️ Voice Assistant
- Microphone-based voice input.
- Spoken assistant responses.
- Voice interaction workflow.
- Concise spoken notifications.
- Full task results displayed on screen.

### 🗃️ Contextual Memory
- Vector-based knowledge retrieval.
- Pinecone integration.
- Contextual information storage.
- Retrieval of relevant information when needed.

### 🖥️ Web & Desktop Applications
- Modern web dashboard.
- Desktop application through Electron.
- Unified assistant experience.
- Professional user interface.

---

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| Python 3.11 | Core programming language |
| FastAPI | Backend API framework |
| LangGraph | AI agent orchestration |
| Groq API | LLM inference |
| Pinecone | Vector database |
| Next.js | Web frontend |
| TypeScript | Frontend development |
| Electron | Desktop application |
| Docker | Containerization |
| Git & GitHub | Version control |

---

## 🏗️ System Architecture

The application follows a modular architecture that separates the frontend, backend, AI orchestration, specialized agents, and external services.

```text
                     USER
                       |
              +--------+--------+
              |                 |
           WEB APP          DESKTOP APP
           Next.js            Electron
              |                 |
              +--------+--------+
                       |
                  FASTAPI
                   BACKEND
                       |
                LANGGRAPH ENGINE
                       |
                 AGENT ROUTER
                       |
          +------------+------------+
          |            |            |
      Research      Coding       Document
       Agent         Agent        Agent
          |            |            |
          +------------+------------+
                       |
                SPECIALIZED TOOLS
                       |
                GROQ LLM API
                       |
              PINECONE VECTOR DB
```

*Architecture diagram represents the intended system design; actual agent availability depends on the implemented modules.*

---

## 📂 Project Structure

```text
AI-personal-assistant-langgraph/
│
├── backend/
│   ├── app/
│   │   ├── agents/
│   │   ├── graph/
│   │   ├── services/
│   │   ├── tools/
│   │   ├── api/
│   │   ├── config.py
│   │   ├── schemas.py
│   │   └── main.py
│   │
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── app/
│   ├── components/
│   ├── services/
│   ├── public/
│   └── package.json
│
├── desktop/
│
├── docker/
│
├── .gitignore
├── README.md
└── LICENSE
```

*Note: This is a logical overview of the project organization. Directory names should match the actual repository implementation.*

---

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Prerequisites

Make sure you have the following installed:

- Python 3.11+
- Node.js and npm
- Git
- Groq API account
- Pinecone account

### 2. Clone the Repository

```bash
git clone https://github.com/prajapatishubham336/AI-personal-assistant-langgraph.git

cd AI-personal-assistant-langgraph
```

### 3. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create and activate a virtual environment:

```bash
python -m venv venv
```

Windows:

```powershell
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 4. Environment Configuration

Create a `.env` file inside the backend directory using the example configuration.

```env
GROQ_API_KEY=your_groq_api_key

PINECONE_API_KEY=your_pinecone_api_key
PINECONE_INDEX_NAME=your_pinecone_index_name

FRONTEND_ORIGIN=http://localhost:3000
```

**Important:** Replace the example values with your actual credentials. Never upload your `.env` file or API keys to GitHub.

### 5. Run the Backend

From the backend directory:

```bash
uvicorn app.main:app --reload
```

Backend:

```text
http://127.0.0.1:8000
```

API Documentation:

```text
http://127.0.0.1:8000/docs
```

### 6. Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create `.env.local` if required:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```

Start the development server:

```bash
npm run dev
```

Frontend:

```text
http://localhost:3000
```

### 7. Desktop Application

The desktop application uses Electron.

Navigate to the desktop directory and follow its package configuration:

```bash
cd desktop
npm install
```

Run the Electron application using the start script defined in its `package.json`.

---

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| `GROQ_API_KEY` | Groq API authentication key |
| `PINECONE_API_KEY` | Pinecone API authentication key |
| `PINECONE_INDEX_NAME` | Pinecone index name |
| `FRONTEND_ORIGIN` | Frontend URL allowed by backend CORS |
| `NEXT_PUBLIC_API_URL` | Backend API URL used by frontend |

Only configure variables that are required by the actual application settings.

---

## 🔌 API Overview

The backend uses FastAPI to expose application services.

Example API categories:

| Category | Purpose |
|---|---|
| Health | Backend health monitoring |
| Chat | Assistant conversations |
| Agents | Agent workflow execution |
| Files | Document upload and analysis |
| Research | Research workflows |
| Memory | Contextual knowledge retrieval |

**API documentation:** `http://127.0.0.1:8000/docs`

*The available endpoints depend on the implemented backend routers.*

---

## 🧠 How It Works

1. **User Input:** The user submits a question, task, voice request, or document.
2. **Request Understanding:** The assistant interprets the request and identifies its requirements.
3. **Task Planning:** LangGraph coordinates the appropriate workflow.
4. **Agent Selection:** The system routes the task to the suitable agent or tool.
5. **Execution:** The selected agent performs the requested operation using the configured services.
6. **Knowledge Retrieval:** Pinecone can provide relevant stored context when required.
7. **Response Generation:** Groq-powered language models help generate the final response.
8. **Result Delivery:** The assistant displays the result and provides a concise voice notification when voice output is enabled.

---

## 📊 Project Goals

The project aims to:

- Build a practical autonomous AI assistant.
- Support multiple categories of real-world tasks.
- Implement modular multi-agent workflows.
- Integrate language models with external tools.
- Provide contextual knowledge retrieval.
- Support document and data analysis.
- Offer web and desktop access.
- Improve productivity through intelligent automation.

---

## 🔮 Future Improvements

- Advanced autonomous planning and execution.
- More specialized AI agents.
- Additional external application integrations.
- Improved document extraction and OCR.
- Advanced long-term memory management.
- More voice interaction capabilities.
- Task execution monitoring.
- Production-ready authentication and authorization.
- Automated testing and CI/CD.
- Cloud deployment and observability.

---

## 🔒 Security

- Store API keys in environment variables.
- Keep `.env` files out of version control.
- Validate uploaded files.
- Apply file-size restrictions.
- Configure CORS for trusted frontend origins.
- Avoid exposing credentials in logs or responses.

---

## 🤝 Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork this repository.
2. Create a feature branch.
3. Make your changes.
4. Test your implementation.
5. Submit a pull request.

---

## 📜 License

This project is currently provided for learning and development purposes.

Add a `LICENSE` file to the repository before declaring a specific open-source license.

---

## 👨‍💻 Author

**Shubham Prajapati**

AI / ML & AI Engineer

- GitHub: [@prajapatishubham336](https://github.com/prajapatishubham336)
- Project: [AI Personal Assistant – LangGraph](https://github.com/prajapatishubham336/AI-personal-assistant-langgraph)

---

## ⭐ Support

If you find this project interesting or useful, consider giving it a ⭐ on GitHub.

**One Assistant. Multiple Agents. Unlimited Possibilities.**

---

<p align="center">

**Created by Shubham**

</p>

