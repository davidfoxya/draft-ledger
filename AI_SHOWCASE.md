# AI Workflow Showcase — Draft Ledger

An honest log of how AI tools were used to build this tool, and where human
judgment set the constraints.

## Constraint framing (human)

The brief came first: a Fearless Draft board for League of Legends coaches
that works with zero data feeds — manual entry only, offline, no accounts,
no Riot artwork or icons, fictional sample data clearly labelled SAMPLE,
and a coach brief that never invents statistics. Every output below was
judged against those constraints.

## Concept and copy (AI-assisted, human-edited)

AI pair-programming drafted the product shape (series board + burned pool +
signature tracker + generated brief), the English UI copy, and the
methodology text. A free-tier LLM was attempted for naming/copy variants
but its free quota returned a rate-limit error, so no output from it was
used; naming ("Draft Ledger") and copy were settled in the pair-programming
pass and edited for coach readability.

## Implementation (AI pair-programming + human integration)

The app — Fearless pool accounting, duplicate/fearless warnings, signature
status, brief generation, localStorage persistence — was written with AI
coding assistance and integrated/tested by hand: syntax checks, headless
browser screenshots of each state, and a logic pass (load SAMPLE → enter a
burned champion in Game 3 → fearless warning fires → brief regenerates).
Demo-state URL parameters (`?state=sample|brief`) were kept deliberately
for screenshot regression checks.

## JetBrains tooling

The project was opened and indexed in **IntelliJ IDEA 2026.3**
(build IU-263.7307.200), using its free core functionality — no paid
trial, subscription, or card was involved. In the IDE we:

- Opened the `fearless-draft` folder as a project and let IDEA detect
  the project structure and index it (HTML/CSS/JavaScript/Markdown all
  recognised).
- Ran IDEA's code inspection over the project (`inspect` profile),
  covering the JavaScript, HTML and CSS sources.
- Marked the project root as a Sources Root, which generated the
  `.idea/` project configuration committed in this repository
  (`modules.xml`, `misc.xml`, `vcs.xml`, `fearless-draft.iml`).

That `.idea/` directory is the on-disk evidence of the JetBrains
tooling step; it was produced by the IDE itself, not written by hand.

## What AI did not do

- No real team, player or match data was generated or implied; the bundled
  sample series is fictional and labelled SAMPLE.
- No AI-generated images or fonts; the design is original CSS.
- No auto-submission: a human reviews and approves the finished tool
  before anything is submitted anywhere.
