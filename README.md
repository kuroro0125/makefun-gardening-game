[![make.fun](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)
[![rank](https://make.fun/badge/best-gardening-game-20261201-2200/kuroro0125/makefun-gardening-game/rank.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)
[![reward](https://make.fun/badge/best-gardening-game-20261201-2200/kuroro0125/makefun-gardening-game/reward.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)

# SUNPATCH — a little garden, grown day by day

A cozy-but-deep garden simulation for the browser, built for the make.fun
**best-gardening-game** bounty. Plant, water, tend and harvest across a
14-day season (Spring days 1–7, Summer days 8–14) ending in a Festival
scoring, or keep growing forever in Free Garden mode.

Pure vanilla JavaScript + Canvas 2D — no libraries, no image assets.
Every sprite is drawn in code and every sound is synthesized WebAudio.

## How to play

Open `game/index.html` in a browser. Click a seed chip (or buy any of the
18 crops' seeds in the shop), click a bed to plant, switch to the watering
can and keep each crop inside its own moisture band — too dry or too wet
both hurt. Sleep to end the day: crops grow overnight, weather rolls in,
pests may move in (spray them), and new stall orders arrive. Harvest at
stage 4, sell at the stall or fulfil orders for bonus coins, and spend
earnings on upgrades. Day 14 ends at the Season Festival results screen.

Tools: Seed / Can / Hands (harvest & clear) / Spray / Fertilizer. Keys 1–5 switch tools,
N sleeps, J opens the journal, Esc goes back.

## What's inside (all counts verified in the shipped code)

- **18 crops** from data tables — each with its own seed cost, sell price,
  grow time (2–6 days), moisture band, home season, yield and hand-drawn
  growth art across 5 stages
- **14 scripted days + Free Garden endless mode**; 2 seasons with
  in-season growth bonuses
- **8 weathers** (sun, cloud, rain, downpour, dry wind, breeze, frost,
  golden day) with a next-day forecast in the top bar
- **4 pests** (aphids, caterpillars, moles, plus the crow as a
  crop-stealing event) with a spray countermeasure
  and a scarecrow upgrade
- **12 stall orders** with deadlines and 1.5× rewards
- **6 upgrades** (Copper Can, Dawn Sprinkler, Old Coat Scarecrow, New Beds
  — 32 → 48 plots, Compost Bin, Cold Frame) plus fertilizer
- **12 achievements**, a day-by-day **garden journal**, a **harvest
  ledger**, and a **wilt-cause diagnosis** ("why did it wilt?")
- **5 HUD systems**: top bar (coins / day / energy / weather), 14-day
  season calendar, orders panel, shop, seed + harvest inventories
- Gardener character who visibly holds the current tool (the watering can
  is labelled WATER and drips), a live garden growing behind the title
  screen, and localStorage best-score records
- `?selftest=1` runs an in-browser self-test (8 checks); `?shot=<scene>`
  renders the canned screenshot scenes used for the preview images

## Layout

- `main.ts` — the make.fun hand-in program (copies `game/` and
  `screenshots/`, writes `dossier.json`)
- `game/src/data/` — the content factory: crops, weather, orders,
  upgrades, pests, days, achievements, texts, and the single tuning
  module `numbers.js`
- `game/src/sim/` — the simulation: state, growth, day cycle, weather,
  pests, orders, economy, actions, saving
- `game/src/render/`, `game/src/hud/`, `game/src/ui/` — code-drawn art,
  HUD systems, and screens (title, journal, almanac, results, help)
- `game/src/meta/` — screenshot scenes and the self-test
- `screenshots/` — the four preview images (1280×800)

## License

MIT (see LICENSE).
