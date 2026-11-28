# Fluent game design notes

Updated November 28, 2026. Fluent is an independent AI literacy prototype with five games and a searchable Word Bank. These are design references, not evidence that Fluent improves learning outcomes. See [Research references](RESEARCH_REFERENCES.md) for full citations.

## What Duolingo documents

| Published mechanism | Duolingo's description | Fluent's translation |
| --- | --- | --- |
| Learn by doing | The [Duolingo Method](https://blog.duolingo.com/duolingo-teaching-method/) describes interactive exercises, hints, and explanations. | Players make a match, choose a word, or correct a simulated error before seeing the explanation. |
| Small steps with feedback | The [Duolingo Method](https://blog.duolingo.com/duolingo-teaching-method/) describes a sequence from simpler recognition to harder application. | Next Three grows from one-word guesses to three-word chains and context changes; What did the model predict? has ten rounds. |
| Visible progress | [Duolingo 101](https://blog.duolingo.com/duolingo-101-how-to-learn-a-language-on-duolingo/) documents short lessons and visible progress. | Fluent marks completed games in the browser. It has no XP, streak, daily goal, or hearts. |
| Varied exercise formats | Duolingo describes [matching and mistake review](https://blog.duolingo.com/ways-to-practice-in-duolingo/). | Fluent uses logo and model matching, word choices, historical analogy guesses, and a simulated voice-tool decision. |

## The five games

**Know the logo** is the featured entry point. Players match seven AI app icons with companies and can save a result image. **Know the model** asks players to match model names to developers. Each connection has source links. The activities practice recognition; they do not measure overall AI fluency.

**Next Three** has ten levels. Players choose one word at a time. A tiny in-browser predictor counts continuations following matching phrases in authored example sentences. When there is no playable match, it tries a shorter phrase, then counts words in the same blank across all examples. It chooses among the available tiles. Later levels let players change a clue, such as *river bank* versus *savings bank*. The revealed counts are from authored examples, not observed probabilities or commercial-model outputs. [Google's language-model lesson](https://developers.google.com/machine-learning/crash-course/llm/index) supports the next-word analogy; [OpenAI's concepts guide](https://developers.openai.com/api/docs/concepts) explains why modern token prediction differs from this whole-word game.

**What did the model predict?** has ten rounds based on pairings reported for a historical static word embedding in [Bolukbasi et al. (2016)](https://arxiv.org/pdf/1607.06520). The sequence moves toward examples of occupational stereotypes. Fluent wrote the choices and difficulty order. It does not run word2vec or a modern language model.

**Speak, then what?** asks players to choose dictation, transcription, or voice conversation for three authored situations, then correct a simulated name error. It uses no microphone and sends no message. Its concept sources are [Wispr Flow](https://docs.wisprflow.ai/articles/2772472373-what-is-flow), [OpenAI's transcription guide](https://developers.openai.com/api/docs/guides/transcription), and [Google's Gemini Live guide](https://support.google.com/gemini/answer/15274899).

## Interaction rules

Each game opens with a two-step quick guide the first time someone starts it on that browser. The guide appears before the game opens, so the logo timer has not started. Starting a game records that its guide was seen; closing the guide leaves it available next time. The games themselves retain their short instructions. The Word Bank and Sources pages have inline introductions without a start gate.

1. Ask for one action before explaining the concept.
2. Give immediate, specific feedback without penalizing a different choice.
3. Put relevant sources beside the reveal or on the Sources page.
4. Preserve keyboard access, visible focus, responsive layout, and reduced-motion preferences.
5. Let players replay any game. A completion mark records participation, not expertise.

Fluent has not been studied for learning effectiveness. It does not implement Duolingo's adaptive scheduling or social competition.
