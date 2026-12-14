"""Weekly check of manoslibresapp.com. Posts a summary to Discord.

Runs from the repository root (GitHub Actions checkout), standard library only.
Exit code 1 when any check fails, so the GitHub run is also marked failed.
"""

from __future__ import annotations

import hashlib
import json
import os
import socket
import ssl
import sys
import time
import urllib.error
import urllib.request
from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path

SITE = "https://manoslibresapp.com"
HOST = "manoslibresapp.com"
USER_AGENT = "ManosLibresSiteCheck/1.0"
TIMEOUT_SECONDS = 20
SLOW_SECONDS = 5.0  # the privacy page holds 3 languages, so it is large
CERT_WARN_DAYS = 14
SUPPORT_EMAIL = "manoslibresapp@proton.me"
PAGES = [
    "/",
    "/politica-de-privacidad.html",
    "/terminos-de-uso.html",
    "/eliminar-cuenta.html",
    # Short addresses given to Apple and Google in the store listings.
    "/politica-de-privacidad",
    "/terminos-de-uso",
    "/eliminar-cuenta",
]
# Files compared byte-for-byte with the repository, to catch a stuck deploy.
DEPLOY_FILES = ["index.html", "politica-de-privacidad.html", "js/i18n.js"]
REDIRECTS = {
    "http://manoslibresapp.com/": SITE,
    "https://www.manoslibresapp.com/": SITE,
}


@dataclass(frozen=True)
class Result:
    name: str
    ok: bool
    detail: str = ""


@dataclass(frozen=True)
class Response:
    status: int
    body: bytes
    location: str
    seconds: float


class _NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):  # noqa: ANN002, ANN003
        return None


_OPENER = urllib.request.build_opener(_NoRedirect)


def fetch(url: str) -> Response:
    full = url if url.startswith("http") else SITE + url
    request = urllib.request.Request(full, headers={"User-Agent": USER_AGENT})
    start = time.monotonic()
    try:
        with _OPENER.open(request, timeout=TIMEOUT_SECONDS) as resp:
            body = resp.read()
            return Response(resp.status, body, resp.headers.get("Location", ""), time.monotonic() - start)
    except urllib.error.HTTPError as err:
        return Response(err.code, err.read(), err.headers.get("Location", ""), time.monotonic() - start)


def check(name: str, func) -> Result:  # noqa: ANN001
    try:
        return func()
    except Exception as err:  # a failed request is a failed check, never a crash
        return Result(name, False, f"{type(err).__name__}: {err}")


def check_page(path: str) -> Result:
    resp = fetch(path)
    if resp.status != 200:
        return Result(f"Page {path}", False, f"status {resp.status}")
    if b"Manos Libres" not in resp.body:
        return Result(f"Page {path}", False, "page content looks wrong")
    if resp.seconds > SLOW_SECONDS:
        return Result(f"Page {path}", False, f"slow: {resp.seconds:.1f}s")
    return Result(f"Page {path}", True, f"{resp.seconds:.1f}s")


def check_not_found() -> Result:
    resp = fetch("/this-page-should-not-exist-check")
    return Result("Unknown address shows 'page not found'", resp.status == 404, f"status {resp.status}")


def check_redirect(source: str, target: str) -> Result:
    resp = fetch(source)
    location = resp.location.rstrip("/")
    expected = target.rstrip("/")
    ok = resp.status in (301, 302, 308) and (location == expected or location == SITE + expected)
    return Result(f"Redirect {source}", ok, f"status {resp.status} -> {resp.location or 'none'}")


def check_support_email() -> Result:
    resp = fetch("/eliminar-cuenta.html")
    return Result("Support email on delete-account page", SUPPORT_EMAIL.encode() in resp.body, SUPPORT_EMAIL)


def check_deploy() -> Result:
    stale = []
    for name in DEPLOY_FILES:
        live = fetch("/" + name)
        local = Path(name).read_bytes()
        if live.status != 200 or hashlib.sha256(live.body).digest() != hashlib.sha256(local).digest():
            stale.append(name)
    if stale:
        return Result("Live site matches latest version on GitHub", False, "out of date: " + ", ".join(stale))
    return Result("Live site matches latest version on GitHub", True)


def check_certificate() -> Result:
    context = ssl.create_default_context()
    with socket.create_connection((HOST, 443), timeout=TIMEOUT_SECONDS) as sock:
        with context.wrap_socket(sock, server_hostname=HOST) as tls:
            expires = ssl.cert_time_to_seconds(tls.getpeercert()["notAfter"])
    days = int((expires - time.time()) // 86400)
    return Result("Security certificate (https)", days >= CERT_WARN_DAYS, f"expires in {days} days")


def run_checks() -> list[Result]:
    checks = [(f"Page {p}", lambda p=p: check_page(p)) for p in PAGES]
    checks += [(f"Redirect {s}", lambda s=s, t=t: check_redirect(s, t)) for s, t in REDIRECTS.items()]
    checks += [
        ("Unknown address shows 'page not found'", check_not_found),
        ("Support email on delete-account page", check_support_email),
        ("Live site matches latest version on GitHub", check_deploy),
        ("Security certificate (https)", check_certificate),
    ]
    return [check(name, func) for name, func in checks]


def discord_message(results: list[Result]) -> dict:
    failed = [r for r in results if not r.ok]
    lines = [f"{'✅' if r.ok else '❌'} {r.name}" + (f" — {r.detail}" if r.detail else "") for r in results]
    run_url = ""
    if os.environ.get("GITHUB_RUN_ID"):
        run_url = f"{os.environ['GITHUB_SERVER_URL']}/{os.environ['GITHUB_REPOSITORY']}/actions/runs/{os.environ['GITHUB_RUN_ID']}"
    title = "manoslibresapp.com: all good" if not failed else f"manoslibresapp.com: {len(failed)} problem(s) found"
    return {
        "username": "Manos Libres website check",
        "embeds": [
            {
                "title": title,
                "url": run_url or SITE,
                "description": "\n".join(lines)[:4000],
                "color": 0x2E7D32 if not failed else 0xC62828,
                "timestamp": datetime.now(timezone.utc).isoformat(),
            }
        ],
    }


def post_to_discord(webhook: str, payload: dict) -> None:
    request = urllib.request.Request(
        webhook,
        data=json.dumps(payload).encode(),
        headers={"Content-Type": "application/json", "User-Agent": USER_AGENT},
        method="POST",
    )
    with urllib.request.urlopen(request, timeout=TIMEOUT_SECONDS) as resp:
        if resp.status not in (200, 204):
            raise RuntimeError(f"Discord answered {resp.status}")


def main() -> int:
    results = run_checks()
    for r in results:
        print(f"{'PASS' if r.ok else 'FAIL'}  {r.name}  {r.detail}")
    webhook = os.environ.get("DISCORD_WEBHOOK_URL", "").strip()
    if webhook:
        post_to_discord(webhook, discord_message(results))
        print("Sent to Discord.")
    else:
        print("DISCORD_WEBHOOK_URL not set; nothing sent.")
    return 0 if all(r.ok for r in results) else 1


if __name__ == "__main__":
    sys.exit(main())
