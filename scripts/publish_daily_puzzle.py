#!/usr/bin/env python3
"""
Editorial CALF — Daily Chess Puzzle Publisher (GitHub Actions)
Pure Python standard library (zero pip dependencies).
Generates:
  - daily_puzzle.svg (480x480 board rotated to solver side, last move highlighted)
  - README.md (Daily Puzzle showcase + interactive solve CTA with UTM + 14-day archive)
  - daily-puzzle.xml (RSS 2.0 feed for aggregators / IFTTT / Zapier / readers)
Optional social auto-posting if GitHub Secrets are set:
  - TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID
  - BLUESKY_HANDLE + BLUESKY_APP_PASSWORD
"""
import datetime as dt
import html
import json
import os
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_PATH = ROOT / "data" / "daily_puzzles.json"
ARCHIVE_PATH = ROOT / "data" / "daily_archive.json"
SVG_PATH = ROOT / "daily_puzzle.svg"
README_PATH = ROOT / "README.md"
RSS_PATH = ROOT / "daily-puzzle.xml"

SITE_BASE = "https://web-privada.editorialcalf.workers.dev"
PAGES_BASE = "https://editorialcalf-alt.github.io"

UNICODE_PIECES = {
    "K": "♔", "Q": "♕", "R": "♖", "B": "♗", "N": "♘", "P": "♙",
    "k": "♚", "q": "♛", "r": "♜", "b": "♝", "n": "♞", "p": "♟",
}


def parse_fen(fen: str):
    parts = fen.split()
    rows = parts[0].split("/")
    board = []
    for r in rows:
        row = []
        for ch in r:
            if ch.isdigit():
                row.extend([""] * int(ch))
            else:
                row.append(ch)
        board.append(row)
    turn = parts[1] if len(parts) > 1 else "w"
    return board, turn


def sq_to_rc(sq: str):
    c = ord(sq[0]) - ord("a")
    r = 8 - int(sq[1])
    return r, c


def apply_uci_move(board, turn: str, uci: str):
    if not uci or len(uci) < 4:
        return board, turn, None, None
    r1, c1 = sq_to_rc(uci[0:2])
    r2, c2 = sq_to_rc(uci[2:4])
    piece = board[r1][c1]
    board[r1][c1] = ""
    # En passant capture
    if piece.lower() == "p" and c1 != c2 and board[r2][c2] == "":
        board[r1][c2] = ""
    # Castling rook shift
    if piece.lower() == "k" and abs(c2 - c1) == 2:
        if c2 == 6:
            board[r1][5] = board[r1][7]
            board[r1][7] = ""
        elif c2 == 2:
            board[r1][3] = board[r1][0]
            board[r1][0] = ""
    # Promotion
    if len(uci) >= 5:
        promo = uci[4].upper() if piece.isupper() else uci[4].lower()
        piece = promo
    board[r2][c2] = piece
    next_turn = "b" if turn == "w" else "w"
    return board, next_turn, (r1, c1), (r2, c2)


def render_svg(board, solver_turn: str, last_from, last_to, title: str, subtitle: str) -> str:
    sq = 54
    margin = 24
    header_h = 44
    board_px = sq * 8
    w = board_px + margin * 2
    h = header_h + board_px + margin * 2
    flipped = solver_turn == "b"

    lines = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}">',
        f'  <rect width="{w}" height="{h}" rx="12" fill="#173326"/>',
        f'  <text x="{margin}" y="27" fill="#f4efe6" font-family="Georgia, serif" font-size="16" font-weight="700">{html.escape(title)}</text>',
        f'  <text x="{w - margin}" y="27" text-anchor="end" fill="#e0bd7a" font-family="Segoe UI, Arial, sans-serif" font-size="13" font-weight="600">{html.escape(subtitle)}</text>',
    ]

    ox, oy = margin, header_h + 6
    lines.append(f'  <rect x="{ox - 2}" y="{oy - 2}" width="{board_px + 4}" height="{board_px + 4}" fill="#b8956a" rx="3"/>')

    for vr in range(8):
        for vc in range(8):
            r = 7 - vr if flipped else vr
            c = 7 - vc if flipped else vc
            is_light = (r + c) % 2 == 0
            fill = "#f0d9b5" if is_light else "#b58863"
            x = ox + vc * sq
            y = oy + vr * sq
            lines.append(f'  <rect x="{x}" y="{y}" width="{sq}" height="{sq}" fill="{fill}"/>')
            if (r, c) == last_from or (r, c) == last_to:
                lines.append(f'  <rect x="{x}" y="{y}" width="{sq}" height="{sq}" fill="#e0bd7a" fill-opacity="0.58"/>')
            piece = board[r][c]
            if piece:
                glyph = UNICODE_PIECES.get(piece, "")
                is_white = piece.isupper()
                p_fill = "#ffffff" if is_white else "#141816"
                p_stroke = "#1b2420" if is_white else "#f4efe6"
                p_sw = "1.1" if is_white else "0.5"
                lines.append(
                    f'  <text x="{x + sq / 2}" y="{y + sq * 0.76}" text-anchor="middle" '
                    f'font-family="Segoe UI Symbol, DejaVu Sans, Noto Sans Symbols2, sans-serif" '
                    f'font-size="40" fill="{p_fill}" stroke="{p_stroke}" stroke-width="{p_sw}">{glyph}</text>'
                )

            # Coordinates on edges
            coord_color = "#7a583a" if is_light else "#f0d9b5"
            if vc == 0:
                rank_lbl = str(8 - r)
                lines.append(f'  <text x="{x + 3}" y="{y + 12}" fill="{coord_color}" font-family="Arial, sans-serif" font-size="10" font-weight="700">{rank_lbl}</text>')
            if vr == 7:
                file_lbl = chr(ord("a") + c)
                lines.append(f'  <text x="{x + sq - 9}" y="{y + sq - 4}" fill="{coord_color}" font-family="Arial, sans-serif" font-size="10" font-weight="700">{file_lbl}</text>')

    lines.append("</svg>")
    return "\n".join(lines) + "\n"


def post_telegram(date_str: str, opening: str, rating: int, turn_text: str, solve_url: str):
    token = os.environ.get("TELEGRAM_BOT_TOKEN", "").strip()
    chat_id = os.environ.get("TELEGRAM_CHAT_ID", "").strip()
    if not token or not chat_id:
        return
    tg_url = solve_url.replace("utm_source=github", "utm_source=telegram")
    text = (
        f"♟️ *Daily Chess Puzzle — {date_str}*\n"
        f"Opening: {opening} · ELO {rating}\n"
        f"*{turn_text}* — Find the winning tactic!\n\n"
        f"▶ Solve interactively (free, no login): {tg_url}"
    )
    payload = json.dumps({"chat_id": chat_id, "text": text, "parse_mode": "Markdown"}).encode("utf-8")
    req = urllib.request.Request(
        f"https://api.telegram.org/bot{token}/sendMessage",
        data=payload,
        headers={"Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=15) as resp:
        print("Telegram posted:", resp.status)


def post_bluesky(date_str: str, opening: str, rating: int, turn_text: str, solve_url: str):
    handle = os.environ.get("BLUESKY_HANDLE", "").strip()
    app_pw = os.environ.get("BLUESKY_APP_PASSWORD", "").strip()
    if not handle or not app_pw:
        return
    bsky_url = solve_url.replace("utm_source=github", "utm_source=bluesky")
    auth_req = urllib.request.Request(
        "https://bsky.social/xrpc/com.atproto.server.createSession",
        data=json.dumps({"identifier": handle, "password": app_pw}).encode("utf-8"),
        headers={"Content-Type": "application/json"},
    )
    with urllib.request.urlopen(auth_req, timeout=15) as resp:
        session = json.loads(resp.read().decode("utf-8"))
    text = f"Daily Chess Puzzle ({date_str}) — {opening} (ELO {rating}). {turn_text}! Solve interactively for free (no login): {bsky_url} #chess #chesspuzzle"
    start = text.index(bsky_url)
    record = {
        "$type": "app.bsky.feed.post",
        "text": text,
        "createdAt": dt.datetime.now(dt.timezone.utc).isoformat().replace("+00:00", "Z"),
        "facets": [{
            "index": {"byteStart": len(text[:start].encode("utf-8")), "byteEnd": len(text[:start + len(bsky_url)].encode("utf-8"))},
            "features": [{"$type": "app.bsky.richtext.facet#link", "uri": bsky_url}],
        }],
    }
    post_req = urllib.request.Request(
        "https://bsky.social/xrpc/com.atproto.repo.createRecord",
        data=json.dumps({"repo": session["did"], "collection": "app.bsky.feed.post", "record": record}).encode("utf-8"),
        headers={"Content-Type": "application/json", "Authorization": f"Bearer {session['accessJwt']}"},
    )
    with urllib.request.urlopen(post_req, timeout=15) as resp:
        print("Bluesky posted:", resp.status)


def main():
    puzzles = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    today = dt.datetime.now(dt.timezone.utc).date()
    date_str = today.isoformat()
    base_date = dt.date(2026, 1, 1)
    diff_days = max(0, (today - base_date).days)
    p = puzzles[diff_days % len(puzzles)]

    pid = p["id"]
    fen = p["fen"]
    moves = p["moves"].split()
    rating = p["rating"]
    opening = p["opening"].replace("_", " ")

    board, turn = parse_fen(fen)
    board, solver_turn, lf, lt = apply_uci_move(board, turn, moves[0] if moves else "")
    turn_text = "White to move" if solver_turn == "w" else "Black to move"

    solve_url = f"{SITE_BASE}/problemas?id={pid}&daily=1&lang=en&utm_source=github&utm_campaign=daily_puzzle"
    scanner_url = f"{SITE_BASE}/escaner?lang=en&utm_source=github&utm_campaign=daily_puzzle_scanner"
    games_url = f"{SITE_BASE}/juegos?lang=en&utm_source=github&utm_campaign=daily_puzzle_games"

    svg = render_svg(board, solver_turn, lf, lt, f"Daily Puzzle · {date_str}", f"{turn_text} · ELO {rating}")
    SVG_PATH.write_text(svg, encoding="utf-8")

    # Update rolling archive
    archive = []
    if ARCHIVE_PATH.exists():
        archive = json.loads(ARCHIVE_PATH.read_text(encoding="utf-8"))
    archive = [a for a in archive if a.get("date") != date_str]
    archive.insert(0, {
        "date": date_str,
        "id": pid,
        "opening": opening,
        "rating": rating,
        "turn": turn_text,
        "url": solve_url,
    })
    archive = archive[:14]
    ARCHIVE_PATH.write_text(json.dumps(archive, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    # Render README.md
    rows = "\n".join(
        f"| {a['date']} | {a['opening']} | {a['rating']} | {a['turn']} | [Solve →]({a['url']}) |"
        for a in archive
    )
    readme = f"""# ♟️ Editorial CALF — Daily Chess Puzzle

Updated automatically every day at **08:00 UTC** via GitHub Actions.

## Today's Puzzle ({date_str})

- **Opening:** {opening}
- **Difficulty:** ELO {rating}
- **Goal:** **{turn_text}** — Find the winning tactical continuation.

[![Daily Chess Puzzle {date_str}](./daily_puzzle.svg)]({solve_url})

### ▶ [Solve Interactively in Browser (Free, No Ads, No Login)]({solve_url})

---

### Free Browser Chess Tools by Editorial CALF
- 🔍 **[Chess.com Mistake Scanner (Local Stockfish)]({scanner_url})** — Scan 6–100 recent Chess.com games locally in your browser and turn your own blunders into puzzles.
- 🎮 **[Original Browser Chess Games]({games_url})** — *Chess vs. Horde* (PvZ-style tower defense), *Lone Knight Survivor*, *Checkmate Architect*, *Chess Mazes* & *Knight's Tour*.
- 📡 **RSS Feed:** [`daily-puzzle.xml`]({PAGES_BASE}/WEB/daily-puzzle.xml)

---

## Recent Daily Puzzles

| Date (UTC) | Opening | ELO | Turn | Interactive Board |
| :--- | :--- | :---: | :--- | :--- |
{rows}
"""
    README_PATH.write_text(readme, encoding="utf-8")

    # Render RSS 2.0 feed
    rss_items = []
    for a in archive:
        pub = dt.datetime.strptime(a["date"], "%Y-%m-%d").strftime("%a, %d %b %Y 08:00:00 +0000")
        rss_items.append(
            f"""    <item>
      <title>Daily Chess Puzzle ({a['date']}): {html.escape(a['opening'])} — ELO {a['rating']}</title>
      <link>{html.escape(a['url'])}</link>
      <guid isPermaLink="false">calf-daily-{a['date']}-{a['id']}</guid>
      <pubDate>{pub}</pubDate>
      <description>{html.escape(a['turn'])}! Solve today's {html.escape(a['opening'])} tactical puzzle (ELO {a['rating']}) interactively for free on Editorial CALF.</description>
    </item>"""
        )
    rss = f"""<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Editorial CALF — Daily Chess Puzzle</title>
    <link>{SITE_BASE}/problemas?daily=1&amp;lang=en&amp;utm_source=rss&amp;utm_campaign=daily_puzzle</link>
    <description>A curated daily tactical chess puzzle updated every morning at 08:00 UTC.</description>
    <language>en</language>
{chr(10).join(rss_items)}
  </channel>
</rss>
"""
    RSS_PATH.write_text(rss, encoding="utf-8")
    print(f"Published Daily Puzzle {date_str}: {pid} ({opening}, ELO {rating}, {turn_text})")

    # Optional social channels (only run if secrets are configured)
    try:
        post_telegram(date_str, opening, rating, turn_text, solve_url)
    except Exception as e:
        print("Telegram skipped/error:", e)
    try:
        post_bluesky(date_str, opening, rating, turn_text, solve_url)
    except Exception as e:
        print("Bluesky skipped/error:", e)


if __name__ == "__main__":
    main()
