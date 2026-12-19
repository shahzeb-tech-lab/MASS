# MASS AI Executive Assistant — Product Requirements Document (PRD)

> Status: Living document. Last reviewed against the code on `main`
> (commit `87b0b41`) and the college project report (November 2026).
> Where this document and the code disagree, the code is the truth and
> this document must be corrected.

## 1. What we are building

MASS (Multi-Agent Smart System) is a **permission-first AI executive
assistant** for email and calendar work. It reads a user's messages and
schedule, understands what needs to happen, prepares the action, and —
depending on risk — either does it automatically, asks the user first,
or refuses. Every action is recorded so the user can see exactly what
was done on their behalf.

Tagline: **"One System. Every Task. Smarter."**

MASS is not an unrestricted chatbot. The language model understands and
plans; deterministic application code decides what is allowed, validates
the result, and writes the audit record.

## 2. Who it is for

| User | Their pain |
|---|---|
| Professionals and founders | Client email buried under routine mail; meeting coordination eats hours |
| Freelancers and small businesses | Follow-ups and scheduling done by hand, inconsistently |
| Students | Reminders, deadlines and follow-ups scattered across tools |

The first audience is a single user managing their own Gmail and Google
Calendar. Teams and companies are a later phase, not the MVP.

## 3. The problem

1. Important email is noticed late because it is buried in routine mail.
2. Arranging one meeting takes four manual steps: read, check calendar,
   pick a slot, reply.
3. Chat assistants can draft text but cannot safely act on a mailbox or
   calendar.
4. Automation tools that do act usually demand broad account access and
   give no per-action control and no readable audit trail.
5. The user has no simple way to say "do this automatically, but always
   ask me before that."

## 4. Product principles (non-negotiable)

1. **Permission first.** Every action is classified by risk before it
   runs: low = automatic, medium = automatic or approval by user rule,
   high = mandatory approval or blocked.
2. **Never invent data.** If a source is not connected, the UI says so.
   No sample numbers presented as real.
3. **Least privilege.** Only the Gmail/Calendar scopes the feature needs.
   Passwords are never collected; access is OAuth and revocable.
4. **Everything is auditable.** Who asked, what the model proposed, which
   tool ran, what the policy decided, whether the user approved, and the
   outcome.
5. **Secrets never reach the model.** Tokens and keys stay in backend
   code and encrypted storage, never in prompts.
6. **One workflow proven end to end beats ten half-built features.**

## 5. The core workflow (the MVP demo)

The client-email-to-meeting workflow is the product in miniature:

1. A client emails: "Can we have a meeting tomorrow?"
2. The Email Agent classifies the message and detects a meeting request.
3. The Orchestrator retrieves context (preferences, past conversation)
   and delegates to the Calendar Agent.
4. The Calendar Agent checks availability and proposes a slot that fits
   the user's working hours and meeting rules.
5. The Permission Engine classifies "create event + send reply" by risk
   and either proceeds or asks the user.
6. On approval, the event and invitation are created and the reply sent.
7. The user is notified; the whole chain is in the audit log.

If this workflow is reliable, every later feature is the same pattern
with a different tool.

## 6. Scope

### 6.1 Phase 1 MVP (what "done" means for this project)

- Gmail: read, classify, summarize, draft, and send with permission.
- Google Calendar: availability, conflict detection, free-slot finding,
  event creation, reminders.
- AI Assistant chat grounded in the user's workspace, with sources shown.
- Dashboard: inbox, calendar, tasks, automations, integrations,
  notifications, AI actions, RAG & memory, settings.
- Permission Engine with auto / approval / block decisions.
- Typed tools only — agents never call provider APIs directly.
- Notifications and a persistent audit log of every action.
- User identity, preferences, and connected-account storage.

### 6.2 Later phases (planned, not MVP)

- Phase 2: Telegram and WhatsApp Business workflows through official
  APIs, permitted LinkedIn/social workflows, career & internship agent,
  daily AI briefing, automation templates.
- Phase 3: multi-user teams, company accounts, analytics, workflow
  marketplace, billing, enterprise controls.

### 6.3 Out of scope

- Unauthorized scraping or password collection.
- Unrestricted control of the user's device.
- Autonomous execution of high-risk or irreversible actions.
- Messaging/social automation outside supported, permitted APIs.
- Production claims before security, privacy, load and user-acceptance
  testing. Until then MASS is an academic prototype.

## 7. Where the product actually stands

Honest status, verified from the code — not from the report alone.
The code is ahead of the November 2026 report in the demo layer and
behind the MVP in real integrations.

### 7.1 Working today (demo layer)

- Next.js dashboard with 11 modules: Dashboard, AI Assistant, Inbox,
  Calendar, Tasks, Automations, Integrations, Notifications, AI Actions,
  RAG & Memory, Settings.
- FastAPI backend with `/health` and `/health/db`.
- Assistant chat with retrieved sources: LangChain + Groq when a key is
  configured, deterministic local fallback when it is not.
- ChromaDB RAG index over the workspace (MiniLM embeddings, keyword
  fallback offline): retrieve, list memories, delete memory, status.
- Synthetic workspace (emails, events, tasks, automations) served by
  demo API routes; inbox, priority inbox, calendar, tasks, automations,
  notifications and daily briefing all read from it.
- Email draft generation that is **held for approval**
  (`requiresApproval`) and recorded in AI Actions.
- In-memory AI activity log for the session; backend tests for the demo
  API and the Milestone 2B data layer.

### 7.2 Foundation in place (not yet wired to the demo)

- PostgreSQL + SQLAlchemy models and Alembic migrations for `users`,
  `user_preferences`, `emails`, `calendar_events` and `tasks`.
- The demo routes do not use these tables yet; demo state is in memory
  and resets when the backend restarts.

### 7.3 Not built yet (the remaining MVP work)

- Real authentication and user accounts (today `/auth/me` returns a demo
  profile).
- Gmail and Google Calendar OAuth connections and live sync.
- Sending email and creating real calendar events.
- The deterministic Permission Engine (today only drafts carry an
  approval flag; there is no risk policy, rule store, or approval flow).
- Persistent `agent_actions` audit log, `connected_accounts`,
  `notifications`, `automation_rules` and `memory_items` tables.
- Automation execution, real notifications, multi-user isolation.
- Deployment beyond a local demo.

### 7.4 Frontend ↔ backend gap diagnosis (2026-12-20)

The frontend is built **ahead** of the backend: its service layer already
calls endpoints that do not exist yet, so those screens can only show
unavailable/error states until the backend catches up.

| Area | Frontend expects | Backend today | Gap |
|---|---|---|---|
| Assistant chat, RAG, inbox read + draft, AI actions, dashboard | `/api/assistant/chat`, `/api/rag/*`, `/api/inbox`, draft, `/api/ai-actions`, dashboard reads | Implemented (demo data) | None for demo; real data still missing |
| Tasks | List, get one, create, update, delete | List only (demo) | 4 endpoints missing |
| Calendar | List, create event, delete event, free slots | List only (demo) | 3 endpoints missing; free-slot logic not in backend |
| Automations | List, create, update, delete | List only (demo) | 3 endpoints + execution engine missing |
| Integrations | List, connect, disconnect | Nothing | Whole module missing (incl. OAuth) |
| Settings | Get + update settings | Nothing | Whole module missing |
| Notifications | List, mark read, mark all read | List only (derived from draft actions) | Read-state endpoints + real notifications missing |
| Auth | Current user, profile update, logout | Demo profile only | Real auth/session missing |

Other condition notes:

- All demo state is synthetic and in memory; a backend restart resets
  the workspace, AI actions and drafts. The database models exist but
  no route reads or writes them yet.
- `frontend/services/api.ts` is an empty file; every service repeats its
  own API base URL instead of sharing one client.
- CORS allows only `http://localhost:3000`; there is no deployment
  configuration, CI, or production environment handling yet.
- Tests: 3 backend test methods (demo API + Milestone 2B data layer);
  no frontend tests. Nothing tests permission decisions, because the
  Permission Engine does not exist yet.
- The November 2026 report understates the demo layer (RAG, Groq
  assistant, draft approval, AI actions were added after it) and must
  not be used alone to judge project condition.

**Overall condition:** a convincing, honest local demo with a real data
foundation underneath — roughly the first third of the Phase 1 MVP. The
missing two-thirds are real identity, real Gmail/Calendar connections,
the Permission Engine, persistence of actions/audit, and the write-side
endpoints the frontend already expects.

## 8. Functional requirements

### 8.1 Assistant and orchestration

- Accept a natural-language command or an incoming email event.
- Convert it to a structured intent; retrieve context and preferences.
- Plan with specialized agents (Email, Calendar) over typed tools.
- Show sources for grounded answers; say so when nothing matches.

### 8.2 Email

- List and prioritize inbox; classify and summarize messages.
- Draft replies in the user's communication style.
- Send only under the permission policy; drafts default to approval.

### 8.3 Calendar

- Show events, detect conflicts, find free slots using working hours,
  time zone and meeting rules.
- Create events/invitations only under the permission policy.

### 8.4 Permission and audit

- Risk classes: summarize/remind = low; routine reply, create event =
  medium; personal reply = medium/high; contract or financial
  commitment = high (mandatory approval); delete important data = block.
- User rules can promote a medium action to automatic; high actions can
  never be promoted.
- Every decision and outcome is written to the audit log and visible in
  AI Actions.

### 8.5 Memory

- Store profile, preferences, working hours, meeting rules,
  communication style and approved history.
- Retrieval must respect per-user isolation; a user can delete memories.

## 9. Non-functional requirements

- **Security:** OAuth 2.0 with least-privilege scopes, encrypted token
  references, signed session tokens, per-user authorization on every
  route, rate limits, timeouts, idempotent tool calls. Incoming email
  text is untrusted input and must never steer the system into an action
  the user did not intend.
- **Reliability:** provider failures surface as honest errors, never as
  invented success; queued work retries safely.
- **Performance:** dashboard reads stay fast on ordinary hardware; the
  demo must run on a student laptop.
- **Cost:** free tiers for development; pricing is not validated and no
  revenue claim is made.
- **Privacy:** disconnecting an integration revokes access; user data can
  be deleted together because every table hangs off the user.

## 10. Success criteria

For the college project, MASS succeeds when:

1. The client-email-to-meeting workflow runs end to end on real Gmail
   and Calendar test accounts, with an approval step the user controls.
2. Every action in that run appears in the audit log with its decision.
3. The demo never presents synthetic data as real.
4. A new team member can run the whole system from the README alone.

## 11. Team and context

College team project (B.Tech CSE, 3rd year, Meerut Institute of
Technology, AKTU), supervised by Mr. Prem Kishor Gautam.
Team: Md Mozammil, Md Saif Ali, Md Atif Khan, Shahzeb Raza.

## 12. Open decisions

- Which LLM provider is the default beyond the Groq demo path, and what
  is the fallback contract when no key exists?
- Where will the first shared deployment live, and who pays for it?
- Does Phase 1 ship with one user only, or minimal multi-user isolation
  from day one? (This PRD assumes isolation-ready data, single-user UX.)
- What is the approval UX on mobile — dashboard only, or push/email too?

## 13. Related documents

- `docs/ARCHITECTURE.md` — how the parts fit together.
- `docs/DATABASE.md` — tables, relations, migrations.
- `docs/SECURITY.md` — what must never go wrong.
- `docs/DESIGN_SYSTEM.md` — how it looks.
- `docs/CODE_STYLE.md` — how we write code here.
- `docs/TESTING.md` — how we prove it works.
- `AGENTS.md` (repo root) — the map for working in this repo.
