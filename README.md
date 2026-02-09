# Data Science Learning Platform

A web-based interactive learning platform that follows a structured **Data Science roadmap**—from statistics and EDA to machine learning, deep learning, NLP, computer vision, and recommender systems.

## Overview

- **Roadmap** (`roadmap.md`) — Structured curriculum with sections, subsections, and topics.
- **Learning material** (`learning_material/`) — Markdown files for each topic (generated from the roadmap or written by hand).
- **Web app** (`ds-learn-platform/`) — React + Vite app: sidebar tree, Markdown viewer with math (KaTeX) and charts (Plotly), and an in-browser **Python playground** (Pyodide).
- **Scripts** (`scripts/`) — Python script to generate `learning_material` folder structure and placeholder files from `roadmap.md`.

## Features

- **Explorable roadmap** — Navigate topics via a file-tree sidebar derived from `learning_material/`.
- **Rich Markdown** — Math (LaTeX via KaTeX), tables, code blocks, GFM.
- **Python playground** — Run Python in the browser with Pyodide (no backend).
- **Responsive layout** — Resizable and collapsible panes for sidebar, content, and code.

## Quick Start

### 1. (Optional) Regenerate learning material from roadmap

If you change `roadmap.md` and want to recreate the folder structure and placeholder files:

```bash
# From project root; use Python 3
python scripts/generate_learning_material.py
```

### 2. Run the web app

```bash
cd ds-learn-platform
npm install
npm run dev
```

Open the URL shown in the terminal (e.g. `http://localhost:5173`).

### 3. Build for production

```bash
cd ds-learn-platform
npm run build
npm run preview   # optional: serve dist/
```

## Project Structure

```
ds-learn-platform/
├── README.md                 # This file
├── roadmap.md                # Curriculum definition (sections, topics)
├── learning_material/        # Markdown content (one file per topic)
│   ├── 1. Statistics (Foundations)/
│   ├── 2. Exploratory Data Analysis (EDA)/
│   ├── 3. Data Preparation/
│   ├── 4. Dimensionality Reduction/
│   ├── 4. Feature Engineering/
│   ├── 5. Text & Data Processing (NLP Foundations)/
│   ├── 6. Core Machine Learning Concepts/
│   ├── 7. Regression/
│   ├── 8. Classification/
│   ├── 9. Clustering/
│   ├── 10. Outlier Detection/
│   ├── 12. Time Series Analysis/
│   ├── 13. Neural Networks & Deep Learning/
│   ├── 14. Computer Vision/
│   ├── 15. NLP with Deep Learning/
│   ├── 16. Recommender Systems/
│   ├── 17. Engineering Skills/
│   └── mathematical_glossary.md
├── ds-learn-platform/       # React + Vite frontend
│   ├── src/
│   │   ├── components/      # Sidebar, MarkdownViewer, PythonEditor, MainLayout
│   │   ├── utils/           # fileSystem, pythonRunner (Pyodide)
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── README.md            # App-specific setup
└── scripts/
    └── generate_learning_material.py   # Roadmap → learning_material structure
```

## Tech Stack

- **Frontend:** React 19, Vite 7, Tailwind-style utilities
- **Content:** Markdown (react-markdown, remark-gfm, remark-math, rehype-katex, rehype-raw)
- **Code:** Monaco Editor (Monaco React), Pyodide (in-browser Python)
- **Charts:** Plotly (react-plotly.js)
- **Layout:** react-resizable-panels

## License

MIT © 2026 Oleg Burik — see [LICENSE](LICENSE).
