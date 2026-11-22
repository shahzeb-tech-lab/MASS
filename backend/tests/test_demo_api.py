"""Smoke-test the browser contracts without a database or Groq credentials."""

import os
import unittest
from unittest.mock import patch

from fastapi.testclient import TestClient

from ai.orchestrator import engine
from backend.api.main import app


class DemoAPITest(unittest.TestCase):
    def test_demo_flow_without_external_services(self):
        engine._model.cache_clear()
        self.addCleanup(engine._model.cache_clear)
        with (
            patch.dict(os.environ, {"MASS_OFFLINE_EMBEDDINGS": "1", "GROQ_API_KEY": ""}),
            TestClient(app) as client,
        ):
            self.assertEqual(client.get("/health").json(), {"status": "ok"})
            preflight = client.options("/api/assistant/chat", headers={
                "Origin": "http://localhost:3000",
                "Access-Control-Request-Method": "POST",
                "Access-Control-Request-Headers": "content-type",
            })
            self.assertEqual(preflight.headers["access-control-allow-origin"], "http://localhost:3000")
            self.assertEqual(preflight.headers["access-control-allow-credentials"], "true")

            response = client.post("/api/assistant/chat", json={"messages": [
                {"role": "user", "content": "What does Sarah Jenkins need for the Q4 AI roadmap deck?"},
            ]})
            response.raise_for_status()
            chat = response.json()
            self.assertIn("4:00 PM", chat["message"])
            self.assertEqual(chat["sources"][0]["id"], "email-roadmap")

            context = client.post("/api/rag/retrieve", json={
                "query": "Sarah Jenkins roadmap deck", "topK": 1, "sourceTypes": ["email"],
            }).json()["contexts"][0]
            self.assertEqual(context["source"]["type"], "email")
            self.assertGreater(context["relevanceScore"], 0)

            inbox = client.get("/api/inbox").json()["emails"]
            reply = client.post(f"/api/inbox/{inbox[0]['id']}/draft").json()
            self.assertIn(inbox[0]["sender"], reply["draft"])
            self.assertTrue(reply["requiresApproval"])
            self.assertEqual(client.get("/api/inbox").json()["emails"][0]["draftReply"], reply["draft"])
            self.assertEqual(client.get(f"/api/ai-actions/{reply['id']}").json()["type"], "email")
            self.assertTrue(client.get("/api/dashboard/daily-briefing").json()["summary"])
            self.assertTrue(client.get("/api/rag/status").json()["lastRetrievalAt"])
