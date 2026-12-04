#!/usr/bin/env python3
import json
import os
import sqlite3
from contextlib import closing
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit
from uuid import UUID

DATABASE = Path(os.environ.get("STATE_DIRECTORY", ".")) / "wishes.sqlite3"
ORIGIN = os.environ.get("GUESTBOOK_ORIGIN", "https://signinandclick-code.github.io")
PORT = int(os.environ.get("GUESTBOOK_PORT", "8197"))
PAGE_SIZE = 100
RESOURCE = "/ucapan-abi-aulya"


def connect():
    conn = sqlite3.connect(DATABASE, timeout=5)
    conn.row_factory = sqlite3.Row
    return conn


class Guestbook(BaseHTTPRequestHandler):
    def setup(self):
        self.request.settimeout(8)
        super().setup()

    def log_message(self, *_):
        pass

    def respond(self, status, body=None):
        payload = b"" if body is None else json.dumps(body, ensure_ascii=True).encode()
        self.send_response(status)
        self.send_header("Cache-Control", "no-store")
        self.send_header("Vary", "Origin")
        self.send_header("X-Content-Type-Options", "nosniff")
        if self.headers.get("Origin") == ORIGIN:
            self.send_header("Access-Control-Allow-Origin", ORIGIN)
            self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type")
            self.send_header("Access-Control-Max-Age", "600")
        if payload:
            self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        if payload:
            self.wfile.write(payload)

    def accepts(self, *, require_origin=False):
        if urlsplit(self.path).path.rstrip("/") not in ("", RESOURCE):
            self.respond(404, {"error": "not_found"})
            return False
        origin = self.headers.get("Origin")
        if origin != ORIGIN and (origin is not None or require_origin):
            self.respond(403, {"error": "origin"})
            return False
        return True

    def do_OPTIONS(self):
        if self.accepts(require_origin=True):
            self.respond(204)

    def do_GET(self):
        if not self.accepts():
            return
        try:
            after = int(parse_qs(urlsplit(self.path).query).get("after", ["0"])[0])
            if not 0 <= after < 2**63:
                raise ValueError
        except ValueError:
            self.respond(400, {"error": "after"})
            return
        try:
            with closing(connect()) as conn:
                rows = conn.execute(
                    "SELECT id, name, message FROM wishes WHERE id > ? ORDER BY id LIMIT ?",
                    (after, PAGE_SIZE + 1),
                ).fetchall()
        except sqlite3.Error:
            self.respond(503, {"error": "storage"})
            return

        self.respond(200, {
            "wishes": [dict(row) for row in rows[:PAGE_SIZE]],
            "more": len(rows) > PAGE_SIZE,
        })

    def do_POST(self):
        if not self.accepts(require_origin=True):
            return
        if self.headers.get_content_type() != "application/json":
            self.respond(415, {"error": "content_type"})
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if not 0 < length <= 8192:
                self.respond(413, {"error": "size"})
                return
            data = json.loads(self.rfile.read(length))
            if not isinstance(data, dict):
                raise ValueError
            if data.get("website", ""):
                raise ValueError
            name, message = data["name"].strip(), data["message"].strip()
            for value in (name, message):
                value.encode("utf-8")
                if "\x00" in value:
                    raise ValueError
            submission = str(UUID(data["submission"], version=4))
            if not 1 <= len(name) <= 80 or not 1 <= len(message) <= 500:
                raise ValueError
        except (ValueError, TypeError, KeyError, AttributeError):
            self.respond(400, {"error": "invalid_wish"})
            return

        try:
            with closing(connect()) as conn, conn:
                conn.execute("BEGIN IMMEDIATE")
                saved = conn.execute(
                    "SELECT 1 FROM wishes WHERE submission = ?", (submission,)
                ).fetchone()
                if saved:
                    status = 200
                elif conn.execute(
                    "SELECT COUNT(*) FROM wishes WHERE submitted_at >= unixepoch() - 60"
                ).fetchone()[0] >= 60:
                    status = 429
                else:
                    conn.execute(
                        "INSERT INTO wishes (submission, name, message) VALUES (?, ?, ?)",
                        (submission, name, message),
                    )
                    status = 201
        except sqlite3.Error:
            self.respond(503, {"error": "storage"})
            return

        self.respond(status, {"ok": True} if status != 429 else {"error": "rate_limit"})


if __name__ == "__main__":
    with closing(connect()) as conn, conn:
        conn.execute("PRAGMA journal_mode=WAL")
        conn.execute("""
            CREATE TABLE IF NOT EXISTS wishes (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                submission TEXT UNIQUE NOT NULL,
                name TEXT NOT NULL,
                message TEXT NOT NULL,
                submitted_at INTEGER NOT NULL DEFAULT (unixepoch())
            )
        """)
        conn.execute("CREATE INDEX IF NOT EXISTS wishes_submitted_at ON wishes(submitted_at)")

    with ThreadingHTTPServer(("127.0.0.1", PORT), Guestbook) as server:
        server.serve_forever()
