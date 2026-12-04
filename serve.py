"""Serve the Janus site, and store the public contract address and social links."""

from __future__ import annotations

import json
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import sign_check

ROOT = Path(__file__).resolve().parent
LINK_FILE = ROOT / "data" / "links.json"
FIELDS = ("tokenAddress", "x", "telegram", "github", "discord", "youtube")
HOST = "127.0.0.1"
PORT = 36530


def clean_links(incoming) -> dict | None:
    if not isinstance(incoming, dict):
        return None
    cleaned = {}
    for key in FIELDS:
        value = incoming.get(key, "")
        if value is None:
            value = ""
        if not isinstance(value, str):
            return None
        value = " ".join(value.split())
        if len(value) > 300:
            return None
        cleaned[key] = value
    return cleaned


def message_for(links: dict) -> str:
    lines = ["Publish the Janus site links."]
    for key in FIELDS:
        lines.append(key + "=" + links.get(key, ""))
    return "\n".join(lines)


def read_links() -> dict:
    if not LINK_FILE.is_file():
        return {key: "" for key in FIELDS}
    try:
        saved = json.loads(LINK_FILE.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError):
        return {key: "" for key in FIELDS}
    cleaned = clean_links(saved)
    return cleaned if cleaned is not None else {key: "" for key in FIELDS}


def write_links(links: dict) -> None:
    LINK_FILE.parent.mkdir(parents=True, exist_ok=True)
    LINK_FILE.write_text(json.dumps(links, indent=2) + "\n", encoding="utf-8")


def links_from_message(message: str) -> dict | None:
    lines = message.replace("\r\n", "\n").split("\n")
    if len(lines) != len(FIELDS) + 1 or lines[0] != "Publish the Janus site links.":
        return None
    links = {}
    for key, line in zip(FIELDS, lines[1:]):
        prefix = key + "="
        if not line.startswith(prefix):
            return None
        links[key] = line[len(prefix) :]
    return links


def _flip_recovery(signature: bytes) -> bytes:
    flipped = bytearray(signature)
    parity = flipped[-1]
    if parity >= 27:
        flipped[-1] = 27 + ((parity - 27 + 1) % 2)
    else:
        flipped[-1] = (parity + 1) % 2
    return bytes(flipped)


def operator_signed(message: str, signature: bytes) -> bool:
    plain = message.replace("\r\n", "\n")
    texts = [message, plain, plain.replace("\n", "\r\n"), "0x" + plain.encode().hex()]
    seen = []
    for text in texts:
        if text in seen:
            continue
        seen.append(text)
        for candidate in (signature, _flip_recovery(signature)):
            recovered = sign_check.recover_address(text.encode(), candidate)
            if recovered == sign_check.ADMIN_ADDRESS:
                return True
    return False


def publish(payload) -> tuple[int, dict]:
    if not isinstance(payload, dict):
        return 400, {"ok": False, "error": "Send the links and the signature."}
    address = payload.get("address")
    signature = payload.get("signature")
    message = payload.get("message")
    if not isinstance(address, str) or not isinstance(signature, str) or not isinstance(message, str):
        return 400, {"ok": False, "error": "Send the links, the wallet, and the signature."}
    links = links_from_message(message)
    if links is None:
        return 200, {"ok": False, "error": "Sign the links again."}
    raw = signature[2:] if signature.startswith("0x") else signature
    try:
        sig = bytes.fromhex(raw)
    except ValueError:
        return 200, {"ok": False, "error": "That signature is not hex."}
    if len(sig) != 65 or address.lower() != sign_check.ADMIN_ADDRESS or not operator_signed(message, sig):
        return 200, {"ok": False, "error": "That wallet is not the operator."}
    try:
        write_links(links)
    except OSError:
        return 200, {"ok": False, "error": "The site could not store the links."}
    return 200, {"ok": True, "links": links}


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        if self.path.startswith("/api/links"):
            self.send_header("cache-control", "no-store")
        else:
            self.send_header("cache-control", "no-cache")
        super().end_headers()

    def do_GET(self):
        path = self.path.split("?", 1)[0]
        if path == "/api/links":
            body = json.dumps({"ok": True, "links": read_links()}).encode()
            self.send_response(200)
            self.send_header("content-type", "application/json; charset=utf-8")
            self.send_header("content-length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        super().do_GET()

    def do_POST(self):
        path = self.path.split("?", 1)[0]
        if path != "/api/links":
            self.send_error(404)
            return
        length = int(self.headers.get("content-length") or "0")
        if length < 0 or length > 20_000:
            body = json.dumps({"ok": False, "error": "That request is too large."}).encode()
            self.send_response(400)
        else:
            raw = self.rfile.read(length) if length else b""
            try:
                payload = json.loads(raw.decode() or "{}")
            except json.JSONDecodeError:
                payload = None
            status, result = publish(payload)
            body = json.dumps(result).encode()
            self.send_response(status)
        self.send_header("content-type", "application/json; charset=utf-8")
        self.send_header("content-length", str(len(body)))
        self.send_header("cache-control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def list_directory(self, path):
        self.send_error(404)
        return None


def main() -> None:
    server = ThreadingHTTPServer((HOST, PORT), Handler)
    print(f"Janus site on http://{HOST}:{PORT}", flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()
