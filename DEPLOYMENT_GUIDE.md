# How to Deploy Your Task Manager to Vercel

Follow these simple steps to get your professional task manager live on the web using Vercel.

## 1. Prepare Your Project
Make sure your project is ready. You should have:
- A `package.json` file.
- A `vite.config.ts` file.
- All your source code in the `src/` directory.

## 2. Push to GitHub (Recommended)
The easiest way to deploy to Vercel is by connecting your GitHub repository.
1. Create a new repository on [GitHub](https://github.com/new).
2. Initialize git in your project folder:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```
3. Connect and push to your GitHub repo:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

## 3. Deploy on Vercel
1. Go to [Vercel.com](https://vercel.com) and sign in (GitHub sign-in is recommended).
2. Click **"Add New..."** and then **"Project"**.
3. Find your repository in the list and click **"Import"**.
4. Vercel will automatically detect that you are using **Vite**.
5. Leave the default settings as they are:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Click **"Deploy"**.

## 4. Alternate Method: Vercel CLI
If you don't want to use GitHub, you can use the Vercel CLI:
1. Install Vercel CLI: `npm install -g vercel`
2. Run `vercel` in your project root.
3. Follow the prompts to log in and deploy.

## 5. Your Site is Live!
Vercel will provide you with a production URL (e.g., `task-manager-seven.vercel.app`).

### Pro Tip
Whenever you push new changes to your GitHub `main` branch, Vercel will automatically redeploy your site with the latest updates!

---
**Created for Mashfiquzzaman Tajbid**
