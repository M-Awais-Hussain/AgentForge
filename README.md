# AgentForge — AI-Powered Code Refactoring Platform

AgentForge is a state-of-the-art developer platform designed to automate code analysis, security auditing, and intelligent refactoring. Built with a multi-agent orchestration layer, it provides real-time insights and code transformations through a premium "Aurora Glass" interface.

---

## 🏛️ System Architecture

AgentForge follows a modern decoupled architecture where a React-based frontend communicates with a high-performance FastAPI backend using Server-Sent Events (SSE) for real-time workflow visualization.

```mermaid
graph TD
    User([User]) -->|Interacts| UI[React Frontend]
    UI -->|SSE Stream Request| API[FastAPI Orchestrator]
    API -->|Invoke| LG[LangGraph Workflow]
    
    subgraph "Intelligent Core"
    LG -->|Multi-Agent Logic| Nodes{Agent Ensemble}
    Nodes -->|LLM Reasoning| Groq[Groq / Llama 3 API]
    Nodes -->|Static Analysis| Lizard[Lizard AST Analyzer]
    end
    
    LG -->|Status Events| Emitter[Event Emitter]
    Emitter -->|Streaming Updates| UI
```

---

## 🤖 The Agent Ensemble (Workflow)

The heart of AgentForge is its **LangGraph** workflow, which orchestrates specialized AI agents to process code in a structured pipeline.

```mermaid
flowchart LR
    Input([Input Code]) --> Analysis[Analysis Agent]
    Analysis --> Intent[Intent Agent]
    Intent --> Refactor[Refactoring Agent]
    Refactor --> Validation{Validation Agent}
    
    Validation -- "Logic Mismatch (Retry)" --> Refactor
    Validation -- "Passed / Max Retries" --> Diff[Diff Generator]
    
    Diff --> Output([Final Result])

    style Analysis fill:#1e293b,stroke:#38bdf8,stroke-width:2px
    style Intent fill:#1e293b,stroke:#38bdf8,stroke-width:2px
    style Refactor fill:#1e293b,stroke:#38bdf8,stroke-width:2px
    style Validation fill:#1e293b,stroke:#f472b6,stroke-width:2px
    style Diff fill:#1e293b,stroke:#38bdf8,stroke-width:2px
```

### Agent Roles:
1.  **Analysis Agent**: Uses AST (Abstract Syntax Tree) analysis via `lizard` to compute NLOC, cyclomatic complexity, and AI-powered security scoring.
2.  **Intent Agent**: Analyzes the functional purpose of the code and categorizes it (e.g., Data Processing, API Handler).
3.  **Refactoring Agent**: Applies transformations based on user-selected focus areas (Performance, Security, Quality).
4.  **Validation Agent**: Acts as a peer reviewer, ensuring the refactored code maintains the original business logic without syntax errors.
5.  **Diff Generator**: Computes a unified diff to highlight exact changes made during the process.

---

## 🧩 Core Capabilities

AgentForge's **Agent Ensemble** is specialized to handle four critical dimensions of software engineering:

### 💎 Code Quality (Clean Code)
- **SOLID Principles**: Ensures classes and functions follow Single Responsibility, Open/Closed, and other design patterns.
- **Naming Conventions**: Renames cryptic variables and functions to meaningful, descriptive identifiers.
- **Readability & DRY**: Eliminates redundant code and improves logic flow to make the codebase more maintainable.

### ⚡ Performance Optimization
- **Time/Space Complexity**: Analyzes loops and data structures to reduce Big O complexity.
- **Memoization & Caching**: Identifies opportunities for caching results of expensive operations.
- **Loop Optimization**: Streamlines iterative processes and avoids redundant computations.

### 🛡️ Security Hardening
- **Vulnerability Scanning**: Detects common security flaws like SQL Injection, XSS, and CSRF.
- **Input Validation**: Ensures all external data is properly sanitized before processing.
- **Safe Dependencies**: Reviews usage of libraries to ensure safe practices are followed.

### 🏗️ Intelligent Refactoring
- **Code Structure**: Reorganizes code into logical blocks and modules.
- **Modularity**: Extracts large functions into smaller, reusable components.
- **Design Patterns**: Implements appropriate patterns (Factory, Strategy, etc.) where they improve the architecture.

---

## ✨ Key Features

- **Real-time Streaming**: Watch the AI "think" as it moves through different stages of the refactoring pipeline.
- **Deep Code Metrics**: Instant feedback on Time Complexity, Cyclomatic Complexity, and Security Risk.
- **Multi-Agent Retries**: If the validation agent detects a logic shift, the refactoring agent retries up to 3 times to get it right.
- **Aurora Glass UI**: A premium, high-performance interface with glassmorphism aesthetics and smooth Framer Motion animations.
- **Monaco Editor Integration**: Professional-grade code editing experience with syntax highlighting.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 19 (Vite)
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Styling**: Tailwind CSS 4.0 + Custom Glassmorphism System
- **Editor**: Monaco Editor

### Backend
- **Framework**: FastAPI (Python 3.10+)
- **Orchestration**: LangGraph
- **AI Integration**: LangChain + Groq (Llama 3.1)
- **Analysis**: Lizard (Static Metrics)
- **Streaming**: SSE (Server-Sent Events)

---

## 🚀 Getting Started

### Prerequisites
- Python 3.10+
- Node.js 18+
- Groq API Key

### Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Create a `.env` file and add your credentials:
   ```env
   GROQ_API_KEY=your_api_key_here
   ```
5. Run the server:
   ```bash
   uvicorn main:app --reload
   ```

### Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

---

## 📜 Assignment Context
This project was developed for the **8th Semester AI Course — Code Refactoring Assignment**. It demonstrates the application of Agentic AI workflows in software engineering automation.
