# AntakshariKit — The Song-Chain Game, Hosted Beautifully

A friendly antakshari host that runs entirely in your browser. One phone in
the middle of the room: the app shows whose turn it is, the letter they must
sing from, a fair countdown, starter-song hints and scores nobody can
argue with.

**Live:** https://abhiramunni.github.io/antaksharikit/

## Why it exists

Every family antakshari eventually hits the same three fights: whose turn
is it, what letter are we on, and who is actually winning. AntakshariKit
settles all three. Type the song a team sang, tap **Sang it**, and the last
letter of that song becomes the next team's challenge — automatically.

## Features

- **Cinematic intro** — marquee bulbs chase around the title, tap to skip,
  quick version on return visits, plus a 3-tip welcome tour.
- **The stage** — a spotlight disc shows the current letter inside a
  countdown ring (30 / 45 / 60 / 90 seconds, same for everyone), with a
  gentle chime when time runs out.
- **Real game logic** — a song scores 10 points, or 5 if the team used a
  hint. A wrong-letter song triggers a host check before it counts.
  Passing hands the same letter on; if every team passes, the disc spins
  a fresh letter so the game never dies. X is a free letter.
- **2–4 teams** — rename them, watch the score pods light up for the team
  in the spotlight, first to 50 / 100 / 150 points wins with confetti.
- **Song bank** — three well-known starter songs for every letter
  (76 in total), tap any letter to peek. The in-game Hint button rotates
  through them.
- **Theme rounds** — Open, Old Gold (pre-1990), Rain & Monsoon, Love
  Songs, Dance Floor, Malayalam Favourites, Travel & Roads.
- **Match log + undo** — every song, pass and spin in order, so "we
  already sang that" is settled in one glance. Undo fixes host mistakes.
- **Copy score summary** for the family group chat, and a two-tap erase.
- Everything is saved in `localStorage` — refresh mid-match and the game
  is exactly where you left it. No signup, no backend.

## Design

Warm editorial palette — ivory paper, espresso ink, bronze, amber and
terracotta — with Fraunces display type and Inter for body text.
AI-generated warm-editorial photography with a slow Ken Burns drift.
The layout is a "game-show stage": marquee bulbs, a central letter disc
with a timer ring, and team score pods — structurally different from the
previous daily apps (PostureKit's clinic chart, FrameKit's gallery
studio, DonorKit's wizard).

## Tech

- One self-contained `index.html` — no backend, no signup, no build step.
- Two AI-generated WebP photos sit beside it in the repo root.
- `qa-test.js` — 70 headless jsdom assertions covering the scoring chain,
  wrong-letter guard, hint halving, pass-all spin, winner flow, undo,
  persistence and erase. Run with `node qa-test.js` (needs jsdom).
- Hosted on GitHub Pages from `main` / root.

## House rules we recommend

- At least two real lines, not just the title.
- The host's decision is final and fast.
- Losers make the chai.
