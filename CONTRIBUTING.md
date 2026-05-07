# 🤝 Contributing to AetherPrompt

First off — **thank you for considering contributing to AetherPrompt!** 🎉

Every contribution, whether it's a bug fix, new feature, documentation improvement, or a simple typo correction, is genuinely appreciated and helps make this project better for everyone.

---

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Commit Message Guidelines](#commit-message-guidelines)
- [Pull Request Process](#pull-request-process)
- [Style Guide](#style-guide)
- [Reporting Bugs](#reporting-bugs)
- [Requesting Features](#requesting-features)

---

## 📜 Code of Conduct

This project and everyone participating in it is governed by the [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code. Please report any unacceptable behavior.

---

## 🌟 How Can I Contribute?

### 🐛 Reporting Bugs
- Use the [Bug Report template](.github/ISSUE_TEMPLATE/bug_report.md)
- Include steps to reproduce, expected behavior, screenshots, and your environment

### 💡 Suggesting Features
- Use the [Feature Request template](.github/ISSUE_TEMPLATE/feature_request.md)
- Explain the problem it solves and how it would benefit users

### 📖 Improving Documentation
- Fix typos, clarify wording, add examples
- No code required — documentation PRs are always welcome!

### 🔧 Writing Code
- Pick up an [open issue](https://github.com/yourusername/aetherprompt/issues) (especially ones tagged `good first issue`)
- Implement new features from the [Roadmap](README.md#-roadmap)

---

## 🚀 Getting Started

### 1. Fork & Clone

```bash
# Fork the repo on GitHub, then clone your fork
git clone https://github.com/YOUR_USERNAME/aetherprompt.git
cd aetherprompt

# Add the upstream remote
git remote add upstream https://github.com/yourusername/aetherprompt.git
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Development Server

```bash
npm run dev
# Opens at http://localhost:5173
```

### 4. Sync with Upstream

Before starting work, always sync with upstream:

```bash
git fetch upstream
git checkout main
git merge upstream/main
```

---

## 🔄 Development Workflow

```bash
# 1. Create a feature branch from main
git checkout -b feature/your-feature-name

# 2. Make your changes

# 3. Test your changes locally
npm run dev

# 4. Build to ensure no build errors
npm run build

# 5. Commit with a clear message
git commit -m "feat: add prompt history persistence"

# 6. Push your branch
git push origin feature/your-feature-name

# 7. Open a Pull Request on GitHub
```

---

## 📝 Commit Message Guidelines

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <short description>

[optional body]
[optional footer]
```

### Types:
| Type | When to use |
|------|-------------|
| `feat` | A new feature |
| `fix` | A bug fix |
| `docs` | Documentation only changes |
| `style` | Formatting, no logic changes |
| `refactor` | Code restructure, no feature/fix |
| `perf` | Performance improvements |
| `test` | Adding or fixing tests |
| `chore` | Build process, tooling changes |

### Examples:
```bash
git commit -m "feat: add dark/light theme toggle"
git commit -m "fix: copy button not working on Safari"
git commit -m "docs: update installation guide for Windows"
git commit -m "refactor: extract prompt templates to separate files"
```

---

## 🔍 Pull Request Process

1. **Ensure your PR targets the `main` branch**
2. **Fill out the PR template completely** — PRs without descriptions may be closed
3. **Link any related issues** (e.g., `Closes #42`)
4. **Keep PRs focused** — one feature/fix per PR is easiest to review
5. **Add screenshots** for UI changes — this greatly speeds up review
6. **Be responsive to feedback** — reviewers may suggest changes

---

## 🎨 Style Guide

### React / JSX
- Use **functional components** with hooks — no class components
- Use **named exports** for components, **default export** at the bottom
- Destructure props in function signature: `function MyComponent({ prop1, prop2 }) {}`
- Keep components **small and focused** (< 150 lines ideally)

### Naming Conventions
- **Components:** `PascalCase` — `BuildButton.jsx`, `AlchemySidebar.jsx`
- **Functions/variables:** `camelCase` — `generatePrompt`, `isLoading`
- **Constants:** `UPPER_SNAKE_CASE` — `MAX_CHAR_LIMIT`
- **CSS classes:** Prefer Tailwind utilities; custom classes in `index.css`

### File Structure
```
src/
├── components/     # One file per component
├── hooks/          # Custom React hooks (future)
└── utils/          # Pure utility functions (future)
```

### Comments
```jsx
// ── Section headers use this format ──
// Regular inline comment for complex logic
// TODO: Add feature description
// FIXME: Known issue description
```

---

## 🐞 Reporting Bugs

Before reporting, please:
1. Search [existing issues](https://github.com/yourusername/aetherprompt/issues) to avoid duplicates
2. Test with the latest `main` branch
3. Collect relevant information (browser, OS, console errors, screenshots)

Use the **Bug Report** issue template to provide structured information.

---

## 💡 Requesting Features

Feature requests are welcome! Please:
1. Check if it's already on the [Roadmap](README.md#-roadmap)
2. Search [existing feature requests](https://github.com/yourusername/aetherprompt/issues?q=label%3Aenhancement)
3. Use the **Feature Request** issue template

---

## ❤️ Recognition

All contributors will be acknowledged in the README credits section. Thank you for making AetherPrompt better!
