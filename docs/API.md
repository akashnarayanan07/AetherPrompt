# 📖 AetherPrompt — Component API Documentation

> Complete reference for all React components in AetherPrompt.

---

## Table of Contents
- [App](#app)
- [Background](#background)
- [Header](#header)
- [InputArea](#inputarea)
- [AlchemySidebar](#alchemysidebar)
- [EnhancerChip](#enhancerchip)
- [BuildButton](#buildbutton)
- [OutputSection](#outputsection)
- [CopyButton](#copybutton)
- [IntentBadge](#intentbadge)
- [AINexus](#ainexus)

---

## App

**File:** `src/App.jsx`

Root component that orchestrates all state and prompt generation logic.

### State
| State | Type | Default | Description |
|-------|------|---------|-------------|
| `rawInput` | `string` | `''` | The user's raw idea text |
| `tone` | `string` | `'Professional'` | Selected tone setting |
| `role` | `string` | `'Expert'` | Selected role persona |
| `constraint` | `string` | `'No Limit'` | Output length/format constraint |
| `output` | `string` | `''` | The generated prompt text |
| `isVisible` | `boolean` | `false` | Whether output section is shown |
| `isLoading` | `boolean` | `false` | Loading state during generation |
| `isCrafting` | `boolean` | `false` | Full-screen crafting animation state |
| `detectedIntent` | `string\|null` | `null` | Classified intent type |

### Core Functions
| Function | Returns | Description |
|----------|---------|-------------|
| `classifyIntent(text)` | `'IMAGE'\|'CODE'\|'FLOWCHART'\|'STUDY'\|'WRITING'` | NLP-lite intent classifier using regex |
| `normalizeInput(text)` | `string` | Expands fictional terms to descriptive language |
| `generateStructuredPrompt()` | `void` (async) | Main orchestrator — classify → normalize → generate |

---

## Background

**File:** `src/components/Background.jsx`

Renders the animated nebula mesh gradient background.

### Props
*None — self-contained animated background.*

### Details
- Uses Framer Motion for slow-pulsing gradient orbs
- Fixed positioning, `z-index: 0`, `pointer-events: none`
- Three layered gradient orbs for depth

---

## Header

**File:** `src/components/Header.jsx`

Displays the app title, tagline, and stats bar.

### Props
*None — static display component.*

### Details
- Staggered entrance animation (0.15s between children)
- Stats: 15+ Tones | 12+ Roles | 8+ Constraints
- Uses Space Grotesk for title, Inter for body

---

## InputArea

**File:** `src/components/InputArea.jsx`

The main textarea for raw idea input.

### Props
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `value` | `string` | ✅ | Controlled textarea value |
| `onChange` | `function` | ✅ | Change handler |
| `isLoading` | `boolean` | ✅ | Disables input during generation |

---

## AlchemySidebar

**File:** `src/components/AlchemySidebar.jsx`

Left sidebar with Tone, Role, and Constraint selectors.

### Props
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `tone` | `string` | ✅ | Selected tone value |
| `setTone` | `function` | ✅ | Tone setter |
| `role` | `string` | ✅ | Selected role value |
| `setRole` | `function` | ✅ | Role setter |
| `constraint` | `string` | ✅ | Selected constraint value |
| `setConstraint` | `function` | ✅ | Constraint setter |

### Available Tones
`Professional`, `Casual`, `Creative`, `Academic`, `Technical`, `Casual Friendly`, `Assertive`, `Inspirational`, `Humorous`, `Poetic`, `Direct`, `Neutral`, `Sophisticated`, `Sympathetic`, `Energetic`

### Available Roles
`Expert`, `Analyst`, `Storyteller`, `Engineer`, `Teacher`, `Researcher`, `Marketer`, `Designer`, `Coach`, `Consultant`, `Philosopher`, `Journalist`

### Output Constraints
`No Limit`, `Concise (50 words)`, `Brief (100 words)`, `Medium (200 words)`, `Detailed (500 words)`, `Comprehensive (1000+ words)`, `One Sentence`, `Bullet Points Only`, `Paragraph Format`

---

## EnhancerChip

**File:** `src/components/EnhancerChip.jsx`

Individual selector card within the sidebar.

### Props
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `label` | `string` | ✅ | Section label text |
| `icon` | `ReactNode` | ✅ | Lucide icon element |
| `value` | `string` | ✅ | Currently selected value |
| `options` | `string[]` | ✅ | Array of selectable options |
| `onChange` | `function` | ✅ | Selection change handler |

---

## BuildButton

**File:** `src/components/BuildButton.jsx`

Primary CTA button — the largest interactive element (Fitts's Law).

### Props
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `onClick` | `function` | ✅ | Click handler |
| `isLoading` | `boolean` | ✅ | Shows spinner when true |

### Animations
- Hover: `scale(1.02)` + neon glow shadow
- Press: `scale(0.98)` for 150ms
- Loading: Rotating icon + disabled state

---

## OutputSection

**File:** `src/components/OutputSection.jsx`

Displays the generated prompt with shimmer border animation.

### Props
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `output` | `string` | ✅ | The generated prompt text |
| `isVisible` | `boolean` | ✅ | Controls AnimatePresence visibility |
| `isLoading` | `boolean` | ✅ | Shows skeleton loader when true |

---

## CopyButton

**File:** `src/components/CopyButton.jsx`

Clipboard copy button with visual toast feedback.

### Props
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `text` | `string` | ✅ | Text to copy to clipboard |

### Behavior
- Uses `navigator.clipboard.writeText()`
- Shows "Copied!" state for 2 seconds after click
- Pulse animation on copy success

---

## IntentBadge

**File:** `src/components/IntentBadge.jsx`

Animated badge showing the detected intent type.

### Props
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `intent` | `'IMAGE'\|'CODE'\|'FLOWCHART'\|'STUDY'\|'WRITING'` | ✅ | Detected intent type |

### Intent Display Map
| Intent | Icon | Color |
|--------|------|-------|
| `IMAGE` | 🎨 | Pink/Rose |
| `CODE` | 💻 | Blue/Cyan |
| `FLOWCHART` | 📊 | Green/Emerald |
| `STUDY` | 📚 | Yellow/Amber |
| `WRITING` | ✍️ | Purple/Violet |

---

## AINexus

**File:** `src/components/AINexus.jsx`

Right panel showing compatible AI tools for the current context.

### Props
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `highlighted` | `boolean` | ✅ | Highlights panel after output is shown |
