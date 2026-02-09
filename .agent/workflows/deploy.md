---
description: Build and Deploy Application
---

This workflow prepares the application for production deployment.

1. **Navigate to App Directory**:
   ```bash
   cd ds-learn-platform
   ```

2. **Lint Code**:
   Ensure there are no linting errors before building.
   ```bash
   npm run lint
   ```
   // turbo

3. **Build Project**:
   Run the Vite build command.
   ```bash
   npm run build
   ```
   // turbo

4. **Verify Build Output**:
   Check the `dist` folder for the generated assets (index.html, assets/).

5. **Preview Production Build**:
   Run a local preview server to test the production build.
   ```bash
   npm run preview
   ```
