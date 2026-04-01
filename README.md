# 🚀 104Digital — Complete Business Operations Suite

A comprehensive business operations platform built for **104Digital**, a Melbourne-based web design & development agency. Built with React + Vite.

## 📦 What's Inside

| Module | Description |
|--------|-------------|
| **📊 Upwork Command Center** | CRM pipeline, proposal tracker, task tickets, daily planner, team KPIs |
| **⬇️ Sales Funnel System** | 5-stage funnel visualization, 8 automations, email sequences, revenue calculator |
| **💰 Grand Slam Offers** | Alex Hormozi $100M framework — 3 premium offers with value stacking & closing scripts |
| **📢 Ads & Campaigns** | 5 ad campaigns (Google/FB/IG/LinkedIn), 4 funnel flows, budget planner, 90-day calendar |

---

## 🚀 Deploy to Netlify (Easiest — 2 Minutes)

### Option A: Drag & Drop (No Git Required)

1. Run locally first:
   ```bash
   npm install
   npm run build
   ```
2. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag the `dist` folder onto the page
4. Done! Your site is live at `https://random-name.netlify.app`
5. (Optional) Change domain in Netlify → Site Settings → Domain Management

### Option B: GitHub + Netlify (Auto-Deploys)

1. Push this project to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - 104Digital Suite"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/104digital-suite.git
   git push -u origin main
   ```

2. Go to [https://app.netlify.com](https://app.netlify.com)
3. Click **"Add new site"** → **"Import from Git"**
4. Select your GitHub repo
5. Settings are auto-configured via `netlify.toml`:
   - Build command: `npm install && npm run build`
   - Publish directory: `dist`
6. Click **"Deploy site"**
7. Every push to `main` will auto-deploy!

---

## 💻 Run Locally

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🛠️ Tech Stack

- **React 18** — UI framework
- **Vite 5** — Build tool (blazing fast)
- **Pure CSS** — No external CSS framework (lightweight)
- **Google Fonts** — Outfit + JetBrains Mono

---

## 📁 Project Structure

```
104digital-suite/
├── public/
├── src/
│   ├── App.jsx              # Main app with navigation
│   ├── main.jsx             # Entry point
│   ├── CommandCenter.jsx    # CRM + Task Tickets + Daily Planner
│   ├── SalesFunnel.jsx      # Sales Funnel + Automations + Calculator
│   ├── GrandSlamOffers.jsx  # Hormozi Offers + Lead Magnets + Scripts
│   └── AdsCampaigns.jsx     # Ad Campaigns + Funnels + Budget
├── index.html
├── package.json
├── vite.config.js
├── netlify.toml             # Netlify auto-config
└── README.md
```

---

## 🔒 Custom Domain (Optional)

After deploying on Netlify:
1. Go to **Site Settings → Domain Management**
2. Add custom domain: `app.104digital.com` (or any subdomain)
3. Add DNS records as shown by Netlify
4. Free SSL certificate is auto-provisioned

---

Built with ❤️ for **104Digital** — Melbourne, Australia
