---
description: How to deploy the project to Vercel using CLI
---

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```
   - Follow the prompts to authenticate via email, GitHub, etc.

3. **Deploy**:
   Run the following command in the project root:
   ```bash
   vercel
   ```
   - **Set up and deploy?**: `Y`
   - **Which scope?**: Select your account.
   - **Link to existing project?**: `N` (unless you already created one).
   - **Project name**: `cafe-aion` (or press Enter for default).
   - **Directory**: `./` (default).
   - **Main settings**:
     - Vercel usually auto-detects Vite/React.
     - **Build Command**: `npm run build`
     - **Output Directory**: `dist`
     - **Development Command**: `npm run dev`
   - If asked to modify settings, say `N` if auto-detection is correct.

4. **Production Deployment**:
   After testing the preview, deploy to production:
   ```bash
   vercel --prod
   ```
