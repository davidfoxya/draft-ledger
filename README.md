# Draft Ledger

**Fearless Draft board for coaches — every pick, accounted for.**

In Fearless Draft, any champion picked in an earlier game is banned for both
teams for the rest of the series. By Game 4 of a BO5, coaches are juggling
40 burned champions, the opponent's remaining signature pool, and ban
priorities — usually on a spreadsheet or a whiteboard. Draft Ledger replaces
that chaos with one board that does the accounting automatically.

![Series board](screenshots/board.png)
![Coach brief](screenshots/brief.png)

## What it does

- **BO3 / BO5 series board** — per-game pick/ban entry with champion search
  (built-in champion list, text + colour blocks only, no game assets).
- **Automatic Fearless tracking** — champions picked in earlier games are
  flagged the moment you type them again, with a warning naming the game
  they were burned in. The burned pool and the still-available pool are
  always visible and searchable.
- **Opponent signature pool** — record comfort/signature picks by role and
  priority (★–★★★). Ledger counts bans against each, marks burned
  signatures, and answers "how many of their signatures are left?" at a
  glance.
- **One-click coach brief** — an English series summary generated from your
  entered data: score, per-game drafts, burned pool, remaining threats, and
  suggested next-game bans from your own scouting priorities. Copy or
  export as text for the team chat.
- **SAMPLE series** — one click loads a clearly labelled fictional series
  (SAMPLE Team A/B) so anyone can see the workflow in seconds. No real team
  or player data is bundled or implied.
- **Offline & private** — pure HTML/CSS/JS, no build step, no network, no
  accounts. State persists in `localStorage` on the coach's own machine.

## Run it

Open `index.html` in any modern browser, or serve the folder:
`python3 -m http.server 8000`. Works offline; responsive for big screens
and phones.

## Methodology

Coaching tools fail when they demand data feeds a team doesn't have.
Draft Ledger is deliberately manual-entry-first: everything on the board is
data the coach typed, so it works in a venue with no internet, no API keys
and no GRID subscription, and the brief never invents statistics — ban
suggestions come only from the coach's own ★ priorities and recorded bans.
The Fearless rule is the product: instead of a generic draft simulator, the
board is organised around the one constraint that makes Fearless series
hard — the shrinking pool — surfacing burned champions, remaining
signatures and next-game threats before the ban phase starts, not during
it. JetBrains tooling: the project was opened and inspected in IntelliJ
IDEA (free core); the committed `.idea/` directory is the evidence. AI
workflow details are in `AI_SHOWCASE.md`.

## Tech

Vanilla HTML/CSS/JavaScript (`index.html`, `style.css`, `app.js`),
`localStorage` persistence, zero dependencies, zero external assets.
Champion names are used nominatively for draft entry; all design is
original and no Riot artwork, icons or data feeds are included.

## License

MIT — see [LICENSE](LICENSE).
