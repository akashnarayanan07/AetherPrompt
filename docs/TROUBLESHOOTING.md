# 🔧 Troubleshooting Guide

> Common issues and their solutions for AetherPrompt.

---

## 🔴 Common Issues

---

### ❌ `npm install` fails

**Symptoms:** Errors about missing packages, network timeouts, or ERESOLVE conflicts.

**Solutions:**

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# If peer dependency conflicts:
npm install --legacy-peer-deps
```

---

### ❌ Dev server won't start / Port 5173 in use

**Symptoms:** `Error: listen EADDRINUSE: address already in use :::5173`

**Solutions:**

```bash
# Kill process using port 5173 (Windows)
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Kill process using port 5173 (Mac/Linux)
lsof -ti:5173 | xargs kill -9

# Or start on a different port
npm run dev -- --port 3000
```

---

### ❌ Build fails with Tailwind CSS errors

**Symptoms:** PostCSS errors, unknown at-rule `@theme`, `@source` errors.

**Cause:** Tailwind CSS 4 has a different configuration model than v3.

**Solution:**

Ensure your `postcss.config.js` uses the v4-compatible plugin:
```js
// postcss.config.js — correct for Tailwind CSS 4
export default {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}
```

And `index.css` starts with:
```css
@import "tailwindcss";
```

---

### ❌ Animations not smooth / Laggy on my machine

**Symptoms:** Framer Motion animations stutter or drop frames.

**Solutions:**
- Open Chrome DevTools → Performance → check for "Forced reflow"
- Disable hardware acceleration-heavy effects on low-end machines
- Reduce `duration` values in motion variants

---

### ❌ Copy button doesn't work

**Symptoms:** Clicking the copy button does nothing.

**Cause:** `navigator.clipboard` requires a **secure context (HTTPS)** or `localhost`.

**Solutions:**
- Make sure you're running on `localhost` during development
- For deployed versions, ensure HTTPS is enabled (Vercel/Netlify do this automatically)

---

### ❌ Fonts not loading (Space Grotesk / Inter)

**Symptoms:** App uses system fonts instead of Space Grotesk / Inter.

**Cause:** No internet connection, or Google Fonts blocked.

**Solution:**

Download and self-host the fonts:
1. Visit https://fonts.google.com
2. Download Space Grotesk and Inter
3. Place font files in `src/assets/fonts/`
4. Update `index.css` to use `@font-face` with local paths

---

### ❌ White screen / App not rendering

**Symptoms:** Blank white page with no content.

**Solutions:**

1. Check the browser console for errors (F12 → Console)
2. Ensure `src/main.jsx` is pointing to the correct component:
   ```jsx
   import App from './App.jsx'
   ```
3. Verify `index.html` has `<div id="root"></div>`
4. Clear browser cache: Ctrl+Shift+R

---

## 🟡 Getting More Help

If none of these solutions work:

1. Search [existing issues](https://github.com/yourusername/aetherprompt/issues)
2. Open a [new bug report](https://github.com/yourusername/aetherprompt/issues/new?template=bug_report.md) with:
   - Your OS and Node.js version
   - The full error message
   - Steps to reproduce
