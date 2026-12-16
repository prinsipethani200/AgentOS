# AgentOS

A modular multi-agent orchestration operating system featuring a web dashboard, FastAPI backend, core orchestration engine, specialized AI agents, LLM/memory/RAG intelligence layers, sandboxed tools, security controls, and execution monitoring.

## Architecture Overview

| Layer | Directory | Purpose |
| --- | --- | --- |
| **Frontend** | `frontend/` | HTML/CSS/JS dashboard for managing agents, tasks, and workflows |
| **Backend API** | `backend/` | FastAPI endpoints, database models, Pydantic schemas, and services |
| **Core Engine** | `core/` | Orchestrator, planner, task manager, agent registry, state, messaging, and workflow engine |
| **Agents** | `agents/` | Base agent and specialized agents (master, research, coding, data, testing, writing, custom) |
| **Intelligence** | `intelligence/` | LLM providers, prompts, short/long-term memory, RAG pipeline, and evaluation |
| **Tools** | `tools/` | Python executor, file manager, web search, API caller, and database tool |
| **Security** | `security/` | Permissions, authentication, execution sandbox, and input validation |
| **Monitoring** | `monitoring/` | Logging, token/usage tracking, cost tracking, and execution monitoring |
| **Storage** | `storage/` | Runtime directories for uploads, agent outputs, RAG documents, and logs |
| **Tests** | `tests/` | Unit and integration test suites for agents, API, orchestrator, and tools |

## Project Structure

```text
AgentOS/
├── frontend/
│   ├── index.html
│   ├── dashboard.html
│   ├── agents.html
│   ├── tasks.html
│   ├── workflows.html
│   ├── css/
│   │   ├── style.css
│   │   ├── dashboard.css
│   │   └── agents.css
│   ├── js/
│   │   ├── main.js
│   │   ├── dashboard.js
│   │   ├── agents.js
│   │   └── api.js
│   └── assets/
├── backend/
│   ├── main.py
│   ├── config.py
│   ├── dependencies.py
│   ├── api/
│   │   ├── auth.py
│   │   ├── agents.py
│   │   ├── tasks.py
│   │   ├── workflows.py
│   │   └── monitoring.py
│   ├── database/
│   │   ├── connection.py
│   │   ├── models.py
│   │   └── migrations/
│   ├── schemas/
│   │   ├── agent_schema.py
│   │   ├── task_schema.py
│   │   └── workflow_schema.py
│   └── services/
│       ├── agent_service.py
│       ├── task_service.py
│       └── workflow_service.py
├── core/
│   ├── orchestrator.py
│   ├── planner.py
│   ├── task_manager.py
│   ├── agent_registry.py
│   ├── state_manager.py
│   ├── communication.py
│   └── workflow_engine.py
├── agents/
│   ├── base_agent.py
│   ├── master_agent.py
│   ├── research_agent.py
│   ├── coding_agent.py
│   ├── data_agent.py
│   ├── testing_agent.py
│   ├── writing_agent.py
│   └── custom_agent.py
├── intelligence/
│   ├── llm/
│   │   ├── llm_provider.py
│   │   └── prompt_manager.py
│   ├── memory/
│   │   ├── short_term.py
│   │   ├── long_term.py
│   │   └── memory_manager.py
│   ├── rag/
│   │   ├── document_loader.py
│   │   ├── embeddings.py
│   │   ├── vector_store.py
│   │   └── retriever.py
│   └── evaluation/
│       ├── evaluator.py
│       ├── performance.py
│       └── feedback.py
├── tools/
│   ├── python_executor.py
│   ├── file_manager.py
│   ├── web_search.py
│   ├── api_tool.py
│   └── database_tool.py
├── security/
│   ├── permissions.py
│   ├── authentication.py
│   ├── sandbox.py
│   └── validation.py
├── monitoring/
│   ├── logger.py
│   ├── usage_tracker.py
│   ├── cost_tracker.py
│   └── execution_monitor.py
├── storage/
│   ├── uploads/
│   ├── agent_outputs/
│   ├── documents/
│   └── logs/
├── tests/
│   ├── test_agents.py
│   ├── test_api.py
│   ├── test_orchestrator.py
│   └── test_tools.py
├── .env
├── .env.example
├── .gitignore
├── requirements.txt
├── Dockerfile
├── docker-compose.yml
└── README.md
```

## Prerequisites

- Python 3.11+
- Git
- Docker & Docker Compose (optional, for containerized deployment)

## Local Setup

1. **Create and activate a virtual environment**

   On Windows (PowerShell):
   ```powershell
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   ```

   On macOS / Linux:
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   ```

2. **Install dependencies**

   ```bash
   pip install -r requirements.txt
   ```

3. **Configure environment variables**

   If `.env` is not present, copy `.env.example` to `.env` and fill in your LLM API keys and security settings:
   ```powershell
   Copy-Item .env.example .env
   ```

4. **Run the backend server** (once `backend/main.py` defines the FastAPI `app`)

   ```bash
   uvicorn backend.main:app --reload --host 0.0.0.0 --port 8000
   ```

5. **Run tests**

   ```bash
   pytest
   ```

## Docker Setup

Build and start the service using Docker Compose:

```bash
docker compose up --build
```

The API will be available at `http://localhost:8000`.
