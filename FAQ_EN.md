# Cradle Plan · Interactive Q&A Game FAQ (English)

> Vue 3 + Vite interactive quiz-game frontend

---

## Table of Contents

- [Basics](#basics)
- [Setup & Run](#setup--run)
- [Question Bank](#question-bank)
- [Features](#features)
- [Deployment](#deployment)
- [License & Contact](#license--contact)

---

## Basics

### Q: What is "Cradle Plan"?

A lightweight **interactive Q&A game** frontend built with Vue 3 + Vite, designed for education, science popularization, training assessment, and parent-child interaction.

### Q: Which frameworks does it use?

Vue 3.4 (Composition API), Vite 5, Pinia 2, Vue Router 4, and TailwindCSS 3. Written in TypeScript / JavaScript.

### Q: Is it open source?

The code is published here. For **commercial licensing**, please contact the author (see [License & Contact](#license--contact)).

---

## Setup & Run

### Q: What are the prerequisites?

- Node.js >= 18.x
- npm or pnpm

### Q: How do I run it locally?

```bash
npm install
npm run dev
```

It typically runs at http://localhost:5173 (see the terminal for the actual port).

### Q: How do I build for production?

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build
```

---

## Question Bank

### Q: Where are the questions defined?

In `src/data/`. The question bank is data-driven, so you can add, remove, or modify questions without touching business logic.

### Q: What question types are supported?

Single-choice, multi-choice, and true/false.

### Q: What fields does a question have?

Typically: stem (question text), options, correct answer, explanation, and category. Adjust the data shape to fit your needs.

---

## Features

### Q: Does it track progress and scoring?

Yes. It provides real-time scoring, a progress bar, and a result-review screen out of the box.

### Q: Can I embed it in another site?

Yes. It is a pure frontend app; after `npm run build` you can embed the `dist/` output in any webpage or host it as a standalone page.

---

## Deployment

### Q: How do I deploy it?

Build with `npm run build` and serve the `dist/` folder with any static file server or CDN. No backend is required.

### Q: Does it need a server / database?

No. It is fully client-side; the question bank is bundled at build time.

---

## License & Contact

- **Developer**: Jinjiang Feihongzhi Technology Enterprise Management Co., Ltd. · Feiyang Qiyuan R&D Center
- **Lead**: Wu Cihong
- **Commercial licensing**: contact the author.

> 中文文档见 [README.md](README.md)；英文文档见 [README_EN.md](README_EN.md)
