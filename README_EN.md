# Cradle Plan · Interactive Q&A Game

> A lightweight Vue 3 + Vite interactive quiz-game frontend for education and science-popularization scenarios, with a data-driven multi-round Q&A experience.

> 中文: [README.md](README.md)

Maintained by **Jinjiang Feihongzhi Technology Enterprise Management Co., Ltd. · Feiyang Qiyuan R&D Center**, part of the Feihongzhi klAI open-source ecosystem.

- 🏠 **Official site**: [https://www.klai.top](https://www.klai.top) — Feihongzhi klAI · Quanzhou manufacturing-AI service provider
- 📦 **Open-source matrix**: [https://www.klai.top/opensource.html](https://www.klai.top/opensource.html)

## 🧩 Introduction

"Cradle Plan" is a lightweight frontend game centered on **interactive Q&A**, suited to knowledge popularization, training assessment, and parent-child interaction. The question bank is data-driven and supports multiple question types (single-choice / multi-choice / true-false) with built-in progress, scoring, and result review.

## 🛠 Tech Stack

| Layer | Technology |
|------|------|
| Frontend framework | Vue 3.4 (Composition API) |
| Build tool | Vite 5 |
| State management | Pinia 2 |
| Router | Vue Router 4 |
| Styling | TailwindCSS 3 |
| Language | TypeScript / JavaScript |

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18.x
- npm or pnpm

### Install & Run

```bash
# Install deps
npm install

# Local dev
npm run dev

# Production build
npm run build

# Preview build
npm run preview
```

By default it runs at http://localhost:5173 (actual port shown in the terminal).

## 📁 Project Structure

```
yaolan-game/
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── src/
│   ├── main.ts                # app entry
│   ├── App.vue                # root component
│   ├── router/                # route config
│   ├── stores/                # Pinia state (questions / progress / score)
│   ├── views/                 # pages (home / quiz / result)
│   ├── components/            # question card / progress bar / result panel
│   ├── data/                  # question bank (JSON / TS)
│   └── assets/                # static assets
```

## 🎮 Core Features

- **Data-driven question bank**: questions live in `src/data`, easy to extend or customize
- **Multiple question types**: single-choice, multi-choice, true/false
- **Progress & scoring**: real-time scoring, progress bar, result review
- **Lightweight & embeddable**: pure frontend; build and embed in any page or deploy standalone

## 🔧 Customize the Question Bank

Edit the question files under `src/data/` to replace the bank. Fields typically include: stem, options, correct answer, explanation, and category — no business-code changes required.

## 📄 License & Contact

- **Developer**: Jinjiang Feihongzhi Technology Enterprise Management Co., Ltd. · Feiyang Qiyuan R&D Center
- **Lead**: Wu Cihong
- **Licensing**: contact the author for commercial licensing.

> English docs: [README_EN.md](README_EN.md) · [FAQ (English)](FAQ_EN.md)
