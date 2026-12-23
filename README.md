# AI Video Prompt Workbench

A lightweight static web app that helps solo creators browse, search, filter, favorite, and copy original AI video prompts.

**中文简介：** 一个给独立创作者用的 AI 视频提示词工作台，可以按分类、画幅和时长筛选，搜索关键词，收藏常用提示词，并一键复制正向提示词与避坑清单。无需账号、无需 API Key、无追踪。

## Why this exists

AI video tools reward clear shot direction. This workbench turns that direction into reusable prompt cards with:

- A specific subject and one readable action
- Camera framing and movement
- Lighting, mood, duration, and aspect ratio
- An “avoid” list for common generation failures
- A short creator tip explaining how to adapt the shot

## Features

- 24 original sample prompts across Product, Food, Travel, Drama, Dance, and Tutorial
- Full-text search across titles, use cases, prompts, tips, and tags
- Category, aspect-ratio, and duration filters
- Favorites saved locally in the browser
- One-click copy for prompts and avoid lists
- Random prompt picker for brainstorming
- Responsive layout for phones and desktops
- No build step, account, analytics, external API, or copied assets

## Run locally

Open `index.html` directly, or serve the folder:

```bash
npm run serve
```

Then visit `http://localhost:4173`.

## Validate the prompt library

```bash
npm test
```

The validation script checks required fields, unique IDs, category coverage, duration and aspect formats, prompt depth, tags, and accidental external URLs.

## Project structure

```text
.
├── index.html
├── assets/
│   ├── app.js
│   └── styles.css
├── data/
│   ├── prompts.js
│   └── prompts.json
└── tests/
    └── validate.mjs
```

## Add a prompt

Add an object to `data/prompts.json` and mirror it in `data/prompts.js`, then run `npm test`. Keep prompts original, specific, and model-agnostic. Do not paste third-party prompt collections or brand-owned copy.

## Roadmap

- Import and export personal prompt collections as JSON
- Chinese/English interface toggle
- Shot-list builder that combines several prompts into a sequence
- Optional GitHub Pages deployment

## License

MIT. See [LICENSE](LICENSE).
