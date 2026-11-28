# Fluent: Learn AI one game at a time

Fluent is a public, web-first AI learning prototype with five games:

1. **Know the logo** — Match AI app logos with their companies.
2. **Know the model** — Match model names with their developers.
3. **Next Three** — Guess the next word, build a three-word continuation, and see how changing context changes a tiny word predictor's choice.
4. **What did the model predict?** — Guess reported pairings from a historical word-embedding study, including examples that reveal stereotypes.
5. **Speak, then what?** — Choose between dictation, transcription, and voice conversation, then correct a simulated error.

The logo game opens the site. The other four games appear below it. A short first-use guide explains how to play each game before its timer or round begins; replays open directly. The searchable **Word Bank** keeps 15 sourced AI terms available as a reference. The Sources page and in-game links explain the evidence and the limits of each activity. Completion marks are saved in this browser; they are not an AI fluency score.

**Play:** https://sarahfor.github.io/Fluency/

## What the simulations do

Next Three counts continuations in authored example sentences. It does not run an LLM or a tokenizer. Modern text models work with tokens, which need not be whole words. The embedding game uses pairings reported by [Bolukbasi et al. (2016)](https://arxiv.org/abs/1607.06520); it does not run that historical model. Speak, then what? uses a simulated recording and sends no message.

The matching games link to official company and product sources. Word Bank definitions and examples were reviewed September 29, 2026; the reference entries do not restore the removed terminology lessons. See [GAME_DESIGN.md](GAME_DESIGN.md) for mechanics and [RESEARCH_REFERENCES.md](RESEARCH_REFERENCES.md) for full citations. Fluent has not been studied for learning effectiveness.

## Run locally

From the repository root:

```sh
python3 -m http.server 4176
```

Then open http://127.0.0.1:4176/.
