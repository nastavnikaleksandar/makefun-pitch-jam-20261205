# Build constraints — The Hundred-Play Pitch Jam

- Read the full competition `RULES.txt`, `competition.yaml`, and `kit.json` before editing.
- This is a plain-text game-pitch contest. The entry itself is not code or an image; the required Node.js program only writes the pitch to `/output/entry.txt`.
- The entry must be exactly four lines in this order: `Name:`, `Hook:`, `Core loop:`, `Why replay:`. Keep the full pitch within 120 words and 800 characters.
- Judge priorities in order: (1) a complete original game with all four parts present; (2) specific replayability that makes 100 plays plausible; (3) an original concrete mechanic, not a familiar game's clone or generic genre label; (4) a clear hook and vivid first 30 seconds; (5) buildable as a small game.
- Brainstorm at least 30 genuinely distinct game concepts, score them against the ordered criteria, and choose the strongest. Avoid famous game names, borrowed settings/rules, generic roguelike/sandbox/battle-royale labels, feature lists, and vague promises of replayability.
- Make the first 30 seconds immediately playable and visual: what the player does, what changes on screen, and what small goal they pursue. Explain exactly what changes between runs and why that invites another play.
- Prefer a small, buildable mechanic with one distinctive twist. Do not overcomplicate the pitch.
- Create `main.ts`, `README.md`, and `STRATEGY.md`. `main.ts` must be deterministic, dependency-free Node.js 22+ and write exactly the four-line UTF-8 pitch to `/output/entry.txt`.
- README must contain exactly three official make.fun badges with actual owner/repo values (`nastavnikaleksandar`, `makefun-pitch-jam-20261205`), the official referral footer (`jknr710v`), and run command `node main.ts`. Do not leave placeholders.
- No network, external packages, APIs, secrets, paid APIs, OpenRouter, purchases, entry fees, wallet funding, financial transactions, or on-chain transactions. Do not use Kilo, Desktop Commander or Antigravity. Use only the free OpenCode model.
- Test twice with bundled Node 22.23.5; compare SHA-256; verify exactly four lines, 1–800 chars, <=120 words, UTF-8 and non-whitespace. Remove `/output/entry.txt` after tests.
- Do not commit, push, or submit during the build session.
