# Doing Nuclear Physics with AI Agents: Lessons from FUSION

15 min, 26 December 2026, 15:45. English title, Chinese slides and notes. After changing any words run `~/anaconda3/bin/python fonts.py` (the Chinese font holds only the characters in use). One continuous WebGL shot: a slide only names a `shot`, and the camera travels there.

```bash
# once per machine (node_modules stays outside the synced folder)
D=~/.cache/talk-build/tdli-talk; mkdir -p $D && cp package.json $D && (cd $D && npm install) && ln -sfn $D/node_modules node_modules
npm run present              # audience view; presenter view with the notes: http://localhost:3041/presenter
python3 make_speaker_notes.py   # after every change of slides.md
qa/go.sh r1                  # screenshots of every state, rendered on the heliumx GPU
```

| File | Content |
|---|---|
| `slides.md` | text, subtitles (`subs`, one per click), Chinese notes |
| `film/shots.ts` | camera and light for every slide and click |
| `film/stage.ts`, `film/shaders.ts` | the scene and its GLSL |
| `physics/` | `run_fresco.py` and `decks.py` (both runs, with ap=0 and ap=1), `wave.jl` (the water), `sky.py` (the stars), `nucleus.jl` (the balls, drawing only) |
| `backup.pdf` | every state as a still, for a room where WebGL fails (not in git) |
| `experiment/` | the question asked again and again, with and without the FRESCO skill of FUSION: `draw.py` runs it (paid API), `cards.py` makes the cards, `runs/` holds every step (kept on my machine, not in git) |

The experiment (DeepSeek V4 Pro, 22 December 2026, at most 40 rounds per request): 20 requests per arm were planned, a spending cap stopped it at 8 without and 18 with the skill, unfinished requests are not counted.
First complete result right: 5 of 8 and 18 of 18. Handed in: 2 of 8 and 18 of 18, all right. All 8 without the skill reached the right value at some point. One reaction and one model, not a general success rate.
Decided after seeing runs: a card shows the first complete result instead of the submitted one, and runs the agent itself titles a test are left out (this raised the arm without the skill from 4 to 5 right).

Red marks what is wrong and nothing else. The film plays in daylight by default, for a projector that cannot show dark pictures; key `L` switches to night and back (`?light`, `?dark`).
If the graphics driver drops the picture, it comes back by itself within seconds (`qa/lost.mjs` tests this).
