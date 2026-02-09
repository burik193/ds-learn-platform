---
description: Data Science Learning Platform Rules
---

# 1. Architecture & Tech Stack
- **Frontend**: React 18+ (using Vite), JavaScript (ES6+), CSS Modules (or plain CSS as established).
- **Backend-less**: Python code execution runs client-side via **Pyodide**. No backend server required for code execution.
- **Routing**: Client-side routing (if needed, currently single-page app structure).
- **State Management**: React `useState` / `useEffect` / `useContext`. Minimize complex state libraries unless necessary.

# 2. File Structure & Data Flow
- **Source of Truth**: `roadmap.md` defines the structure of the learning material.
- **Content Generation**: Run `scripts/generate_learning_material.py` to parse `roadmap.md` and generate the file system in `learning_material/`.
- **Do NOT Edit Generated Files**: Any changes to learning content (titles, structure) must happen in `roadmap.md`. The generator script overwrites `learning_material/`.

# 3. Styling & Aesthetics
- **Design Language**: "Premium", modern, clean UI. Use proper spacing, typography (Inter/system-ui), and subtle shadows/borders.
- **Color Palette**: 
  - Backgrounds: `#ffffff` (light), `#1e1e1e` (dark/editor).
  - Accents: Indigo/Purple gradients for branding.
  - Text: Dark gray (`#343a40`) for readability.
- **Icons**: Use `lucide-react` for consistent iconography.
- **Layout**: Flexible, resizable panels (`react-resizable-panels`). ensuring responsiveness.

# 4. Code Quality
- **Components**: Functional components with hooks.
- **Linting**: Follow standard ESLint rules.
- **Error Handling**: Wrap critical sections (like file loading) in `try-catch` blocks and use Error Boundaries for UI crashes.
- **Performance**: Use `React.memo` or `useMemo` sparingly, only where necessary. Dynamic imports for heavy libraries (Pyodide).

# 5. Python Execution Environment
- **Pyodide Version**: Use v0.26.2 (or newer stable).
- **Execution**: Asynchronous (`runPythonAsync`).
- **IO**: Capture `stdout` and `stderr` to display in the terminal pane.
- **Security**: Sandoxed execution in browser; be mindful of resource usage.
