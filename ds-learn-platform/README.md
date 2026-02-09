# Data Science Learning Platform

A web-based interactive learning platform for the Data Science Roadmap.

## Features
- **Explorable Roadmap**: Interactive file tree navigation based on `roadmap.md`.
- **Content Viewer**: Beautiful Markdown rendering for learning materials.
- **Python Playground**: In-browser Python execution using Pyodide. Run code safely without a backend.
- **Responsive Layout**: Resizable and collapsible panes for Sidebar, Content, and Code.

## Setup & Run

1. **Install Dependencies**
   ```bash
   cd ds-learn-platform
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   Open the link shown in terminal (usually `http://localhost:5173`).

3. **Build for Production**
   ```bash
   npm run build
   # Serve the dist folder
   npm run preview
   ```

## Structure
- `src/components`: UI Components (Sidebar, MarkdownViewer, PythonEditor).
- `src/utils`: Helper functions (file system parsing, python runner).
- `../learning_material`: The actual content (Markdowns generated from roadmap).
