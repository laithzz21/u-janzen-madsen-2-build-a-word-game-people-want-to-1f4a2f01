# Nestword — the word inside the word

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/laithzz21/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/laithzz21/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A 90-second word game about growing words around other words. You start
from a three-letter seed — say **ART** — and every word you play must be a
longer real word that contains the current word whole, in order, as
consecutive letters: **ART ⊂ PART ⊂ PARTY ⊂ PARTYING**. The old word never
leaves; it stays underlined inside the new one, and earlier words become
rings around it like tree rings.

**Rules:** each nest scores 10 points per new letter plus a chain bonus and
adds +2 seconds. A hint (−15) shows a possible nest with its vowels hidden;
a new seed restarts the chain, three times a round. The panel always shows
how many dictionary words can still grow around your current word, because
the heart of the game is the tension between greedy long jumps (more points,
but few words contain PARTYING) and staying growable (PART can still become
PARTNER, DEPART or PARTIAL).

**Controls:** type a word and press Enter (or click “Nest it”); `?` for a
hint, `Esc` for a new seed. Mouse works for every button.

**Play it:** serve `game/` with any static server and open `index.html`
(for example `node serve.ts`, then http://localhost:8080). No install, no
network, no build step. `node main.ts` hands the entry in: it copies `game/`
and `screenshots/` to `$MAKEFUN_OUTPUT_DIR` (or `/output`) and writes
`dossier.json` there.
