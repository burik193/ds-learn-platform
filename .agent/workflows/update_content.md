---
description: Update Learning Material from Roadmap
---

This workflow guides you through updating the learning content based on changes in `roadmap.md`.

1. **Edit roadmap.md**:
   Open `f:\PycharmProjects\ds_learning_road\roadmap.md` and make your changes (add sections, modify descriptions).

2. **Run Generator Script**:
   Execute the Python script to regenerate the file structure.
   ```bash
   python scripts/generate_learning_material.py
   ```
   // turbo

3. **Verify Generation**:
   Check `f:\PycharmProjects\ds_learning_road\learning_material` to ensure new files are created/updated.

4. **Restart Dev Server (if needed)**:
   If the file structure changed significantly, restart the Vite server to pick up new globs.
   ```bash
   cd ds-learn-platform
   npm run dev
   ```
