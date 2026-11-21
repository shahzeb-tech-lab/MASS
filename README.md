# 🤖 AI Executive Assistant

> AI-powered SaaS platform for intelligent email management, meeting scheduling, task automation, and digital workflow management.

## 📌 Overview

AI Executive Assistant is an AI-powered SaaS platform designed to manage authorized digital work on behalf of a user.

The system understands natural-language instructions, retrieves relevant information, plans tasks, uses authorized tools and APIs, executes permitted actions, verifies results, and notifies the user whenever human approval or attention is required.

The initial MVP focuses on:

- 📧 Gmail
- 📅 Google Calendar
- 🤖 AI Assistant
- 🖥️ Dashboard
- 🔐 Permission & Approval Engine
- 🧠 AI Memory
- 🔔 Notifications
- ⚙️ Automation Workflows

---

## 🎯 Objectives

- Understand natural-language instructions.
- Automate repetitive email and calendar workflows.
- Read, classify, summarize, and draft email responses.
- Find available calendar slots and schedule meetings.
- Use AI agents and tool calling for task execution.
- Keep sensitive actions under user control.
- Maintain user preferences and approved history.
- Provide a centralized dashboard for digital activities.

---

## 🏗️ System Architecture

```text
                    ┌─────────────────────┐
                    │   Web Dashboard     │
                    │ Next.js + TypeScript│
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │      FastAPI        │
                    │     API Gateway     │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │   AI Orchestrator   │
                    └──────────┬──────────┘
                               │
                 ┌─────────────┴─────────────┐
                 ▼                           ▼
        ┌────────────────┐          ┌─────────────────┐
        │   Email Agent  │          │ Calendar Agent  │
        └───────┬────────┘          └────────┬────────┘
                │                            │
                ▼                            ▼
          Gmail API                  Google Calendar API
                │                            │
                └─────────────┬──────────────┘
                              ▼
                   ┌────────────────────┐
                   │ Permission Engine  │
                   └──────────┬─────────┘
                              ▼
                   ┌────────────────────┐
                   │ Action + Validation│
                   └──────────┬─────────┘
                              ▼
                   ┌────────────────────┐
                   │ Database + Audit   │
                   │ Logs + Notification│
                   └────────────────────┘
```

## Run the local AI demo

Use Python 3.12 or later. From the repository root, install the backend dependencies and start FastAPI.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn backend.api.main:app --host 127.0.0.1 --port 8000
```

In a second terminal, start Next.js and open http://localhost:3000.

```powershell
cd frontend
pnpm install
pnpm dev
```

The demo seeds a synthetic workspace at startup. PostgreSQL, Gmail OAuth, and a Groq key are optional. Drafting generates a preview for review and records it in AI Actions. The workspace's index and activity reset when the backend restarts.

Chroma uses its local MiniLM embedding model. Allow the first model download before presenting, or set `MASS_OFFLINE_EMBEDDINGS=1` in the root `.env` to start with keyword similarity. A missing or unusable `GROQ_API_KEY` enables local responses. For live generation on a free or developer Groq account, set `GROQ_API_KEY` and `GROQ_MODEL=openai/gpt-oss-120b` in `.env`.

For a quick walkthrough, open Dashboard, ask the Assistant “What does Sarah Jenkins need for the Q4 AI roadmap deck?”, then open Inbox and draft a reply to Sarah. The Assistant shows its sources and AI Actions records both operations.
