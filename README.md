> **English / 英文文档**：[README_EN.md](README_EN.md) · [FAQ (English)](FAQ_EN.md)

# 摇篮计划 · 互动问答游戏 (Cradle Plan · Interactive Q&A Game)

> 基于 Vue 3 + Vite 的轻量互动问答游戏前端，面向教育与科普场景，支持题库驱动的多轮互动答题体验。

本项目由 **晋江市飞虹智科技企业管理有限公司 · 飞扬企源研发中心** 维护，是飞虹智 klAI 开源生态的一部分。

- 🏠 **官方网站**：[https://www.klai.top](https://www.klai.top) — 飞虹智 klAI · 泉州制造业 AI 服务商
- 📦 **开源矩阵**：[https://www.klai.top/opensource.html](https://www.klai.top/opensource.html)

---

## 🧩 项目简介

「摇篮计划」是一个以**互动问答**为核心的轻量级前端游戏，适用于知识科普、培训考核、亲子互动等场景。题库由数据驱动，支持单选 / 多选 / 判断等多种题型，并内置进度、计分与结果回顾。

## 🛠 技术栈

| 层级 | 技术 |
|------|------|
| 前端框架 | Vue 3.4（Composition API） |
| 构建工具 | Vite 5 |
| 状态管理 | Pinia 2 |
| 路由 | Vue Router 4 |
| 样式 | TailwindCSS 3 |
| 语言 | TypeScript / JavaScript |

## 🚀 快速开始

### 前置条件

- Node.js >= 18.x
- npm 或 pnpm

### 安装与运行

```bash
# 安装依赖
npm install

# 本地开发
npm run dev

# 生产构建
npm run build

# 预览构建产物
npm run preview
```

启动后默认访问 http://localhost:5173 （具体端口以终端输出为准）。

## 📁 目录结构

```
yaolan-game/
├── index.html
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── package.json
├── src/
│   ├── main.ts                # 应用入口
│   ├── App.vue                # 根组件
│   ├── router/                # 路由配置
│   ├── stores/                # Pinia 状态（题目 / 进度 / 计分）
│   ├── views/                 # 页面（首页 / 答题 / 结果）
│   ├── components/            # 答题卡片 / 进度条 / 结果面板
│   ├── data/                  # 题库（JSON / TS）
│   └── assets/                # 静态资源
```

## 🎮 核心功能

- **题库驱动**：题目集中在 `src/data`，便于增删改与二次开发
- **多题型**：支持单选、多选、判断题
- **进度与计分**：实时计分、进度条、结果回顾
- **轻量可嵌入**：纯前端，可打包后嵌入任意网页或作为独立页部署

## 🔧 自定义题库

编辑 `src/data/` 下的题目文件即可替换题库，字段通常包含：题干、选项、正确答案、解析、所属分类。无需改动业务代码。

## 📄 许可证与联系

- **开发主体**：晋江市飞虹智科技企业管理有限公司 · 飞扬企源研发中心
- **负责人**：吴赐虹
- **授权**：如需商用授权请联合作者

> 中文文档见 [README.md](README.md)；英文文档见 [README_EN.md](README_EN.md) · [FAQ (English)](FAQ_EN.md)
