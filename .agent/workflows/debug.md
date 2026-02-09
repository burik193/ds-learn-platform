---
description: Debugging Common Issues
---

Common debugging steps for the DS Learning Platform.

# Blank Screen / Crash
1. **Check Browser Console**: Look for global errors caught by `window.onerror`.
2. **Check App Error Boundary**: Verify if the React `ErrorBoundary` caught a component crash.
3. **Verify File System**: Ensure `learning_material` structure matches what `fileSystem.js` expects.

# Python Execution Errors
1. **Pyodide Loading**: Check if `pyodide.js` loaded successfully (Network tab).
2. **Version Mismatch**: Ensure `v0.26.2` is used in `pythonRunner.js`.

# Layout Issues
1. **Resizable Panels**: Verify `orientation` and `panelRef` props in `MainLayout.jsx`.
2. **CSS**: Check `MainLayout.css` for flexbox issues.
