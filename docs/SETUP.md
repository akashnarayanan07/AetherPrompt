# 🛠 AetherPrompt — Detailed Setup Guide

> A step-by-step guide to get AetherPrompt running on your machine from scratch.

---

## Prerequisites

Before you begin, make sure you have the following:

| Requirement | Minimum Version | Check Command |
|------------|-----------------|---------------|
| **Node.js** | 18.x or higher | `node --version` |
| **npm** | 9.x or higher | `npm --version` |
| **Git** | 2.x or higher | `git --version` |

**Download Node.js:** https://nodejs.org/en/download

---

## Installation (Step-by-Step)

### Step 1 — Clone the Repository

```bash
git clone https://github.com/yourusername/aetherprompt.git
cd aetherprompt
```

### Step 2 — Install Dependencies

```bash
npm install
```

This installs:
- React 19, React DOM
- Framer Motion 11
- Lucide React
- Tailwind CSS 4, PostCSS, Autoprefixer
- Vite 5, @vitejs/plugin-react

### Step 3 — Start the Dev Server

```bash
npm run dev
```

The terminal will show:
```
  VITE v5.x.x  ready in Xms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

Open **http://localhost:5173** in your browser.

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot-reload |
| `npm run build` | Build optimized production bundle to `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Environment Setup (Optional)

The app works out of the box — no `.env` file needed.

If you want to extend it with AI APIs:

```bash
# Copy the template
cp .env.example .env

# Edit with your values
notepad .env     # Windows
nano .env        # Mac/Linux
```

---

## Verifying Your Setup

After `npm run dev`, verify:

- ✅ The nebula gradient background animates
- ✅ "AetherPrompt" title fades in
- ✅ Sidebar has Tone/Role/Constraint dropdowns
- ✅ Typing in the textarea and clicking "BUILD PROMPT" generates output
- ✅ The copy button copies text to clipboard

---

## Windows-Specific Notes

If you're on Windows and encounter issues:

```powershell
# If npm is not recognized, restart PowerShell after Node.js install
# Or use Windows Terminal

# Allow script execution if needed:
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

---

## macOS/Linux Notes

```bash
# If permission errors occur
sudo chown -R $(whoami) ~/.npm

# Or use nvm for Node version management
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 20
nvm use 20
```

---

## Upgrading Dependencies

```bash
# Check for outdated packages
npm outdated

# Update all to latest
npm update

# Or use npm-check-updates for major version bumps
npx npm-check-updates -u
npm install
```
