#!/usr/bin/env bash
# HARNESS: starts every Claude Agent SDK (TypeScript) + Angular server on its harness ports (QA-RULES §4: never 3000/8000).
#   8541 Claude Agent SDK agent (backend/main.ts; doc: 8000, via its own AGENT_PORT)
#   8540 Copilot Runtime (frontend/server.ts; doc: 8200, via its own PORT): /api/copilotkit, /api/copilotkit-builtin
#   4360 ng serve (doc: 4200, --port)
#   8542 Components and surfaces runtime (frontend-genui/server.ts; doc: 8200, changed in the file): BuiltInAgent, OPENAI_API_KEY from frontend/.env
#   4361 ng serve for frontend-genui/ (Components and surfaces only: provideGenerativeUI must be in the ROOT providers)
# Keys: backend/.env (ANTHROPIC_API_KEY) and frontend/.env (OPENAI_API_KEY, ANTHROPIC_API_KEY,
# CPK_INTELLIGENCE_API_KEY); see the .env.example files. A missing .env starts the servers without keys.
cd "$(dirname "$0")"
mkdir -p logs

(cd backend && AGENT_PORT=8541 npx tsx main.ts > ../logs/agent-8541.log 2>&1) &
(cd frontend && PORT=8540 CLAUDE_AGENT_URL=http://localhost:8541/ npx tsx --env-file-if-exists=.env server.ts > ../logs/runtime-8540.log 2>&1) &
(cd frontend && npm start -- --port 4360 > ../logs/angular-4360.log 2>&1) &
(cd frontend-genui && npx tsx --env-file-if-exists=../frontend/.env server.ts > ../logs/runtime-genui-8542.log 2>&1) &  # ADDED: Components and surfaces runtime
(cd frontend-genui && npm start > ../logs/angular-genui-4361.log 2>&1) &  # ADDED: isolated Components and surfaces app
wait
