# Changelog

All notable changes to **AetherPrompt** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Planned
- Prompt history with localStorage persistence
- Export prompts as TXT / JSON / PDF
- Real AI API integration (OpenAI, Anthropic, Gemini)
- Shareable prompt links
- Theme toggle (Dark / Light)

---

## [1.0.0] — 2026-05-07

### 🎉 Initial Release

#### Added
- **5-Type Intent Classifier** — Automatically detects IMAGE, CODE, FLOWCHART, STUDY, or WRITING intent
- **Smart Term Normalization** — Expands fictional/unclear terms into rich descriptive language (10 built-in mappings)
- **Alchemy Sidebar** — Tone (15+ options), Role (12+ options), Constraint (9 options) selectors
- **Nebula-Glass UI** — Full glassmorphism aesthetic with animated mesh gradient background
- **Framer Motion Animations** — Staggered entrance, hover states, loading orb, output reveal
- **One-Click Copy** — Clipboard copy with toast notification feedback
- **AI Nexus Panel** — Compatible AI tools reference panel (ChatGPT, Midjourney, Claude, etc.)
- **Intent Badge** — Animated badge showing detected intent type after generation
- **Fully Responsive** — Mobile, tablet, and desktop layouts
- **Structured Output Templates** — Professional prompt templates for all 5 intent types
- **Loading State** — Spinning conic gradient orb with pulsing text during generation
- Google Fonts integration (Space Grotesk + Inter)
- Custom scrollbar styling
- Glassmorphism focus states for inputs/textareas

#### Technical Stack
- React 19.x
- Vite 5.x
- Tailwind CSS 4.x
- Framer Motion 11.x
- Lucide React icons

---

*For older versions or pre-release history, see git log.*
