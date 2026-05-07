# AetherPrompt Implementation Plan
## A High-End AI Prompt Builder with "Nebula-Glass" Aesthetic

---

## 📋 Project Overview
**Application Name:** AetherPrompt  
**Type:** Single-Page React Application  
**Aesthetic:** Hyper-futuristic "Nebula-Glass" design  
**Primary Goal:** Provide a beautiful, intuitive interface for building and enhancing AI prompts

---

## 1️⃣ Visual Architecture

### Color Palette
| Element | Color | Usage |
|---------|-------|-------|
| Background | `#020205` | Deep midnight canvas base |
| Primary Gradient 1 | `#4F46E5` | Indigo (mesh gradient) |
| Primary Gradient 2 | `#7C3AED` | Violet (mesh gradient) |
| Glass White Opacity | `white/5` | Container backgrounds |
| Border Color | `white/10` | Subtle container borders |
| Text Primary | `white` | Headers and main text |
| Text Secondary | `gray-300` | Body text and descriptions |

### Typography System
- **Headers:** 'Space Grotesk' (font-bold, tracking-tight)
- **Body Text:** 'Inter' (font-normal, leading-relaxed)
- **Font Sizes:**
  - Main Title: 3xl-4xl
  - Section Titles: 2xl
  - Input Labels: lg
  - Body/Descriptions: base-sm

### Glassmorphism Properties
All containers use:
```css
backdrop-filter: blur(12px)
background: rgba(255, 255, 255, 0.05)
border: 1px solid rgba(255, 255, 255, 0.1)
box-shadow: 0 8px 32px rgba(79, 70, 229, 0.1)
```

---

## 2️⃣ Component Structure

### Layout Hierarchy
```
<Page>
  ├─ Background (Animated Mesh Gradient)
  ├─ Content Container (max-w-7xl)
  │  ├─ Header Section
  │  │  └─ Title + Subtitle
  │  ├─ Main Grid (2 columns on desktop, 1 on mobile)
  │  │  ├─ Left Column (Main Input Area) - 2/3 width
  │  │  │  ├─ Raw Idea Input Box (frosted-glass)
  │  │  │  │  └─ Large Input Textarea
  │  │  │  └─ Build Button (Fitts's Law - PRIMARY CTA)
  │  │  └─ Right Column (Sidebar) - 1/3 width
  │  │     └─ "Alchemy" Enhancer Chips
  │  │        ├─ Tone Selector
  │  │        ├─ Role Selector
  │  │        ├─ Constraints Toggle
  │  │        └─ [Additional Enhancers]
  │  └─ Output Section (Full Width Below)
  │     ├─ Output Title
  │     └─ Structured Prompt Display (with shimmering border)
  │        └─ Copy Button (at screen edge - infinite target)
```

---

## 3️⃣ Components Breakdown

### A. Background Component
- **Purpose:** Animated mesh gradient background
- **Animation:** Slow-moving gradient shifts (Framer Motion)
- **Duration:** 20-30 second loops
- **Staggered layers** for depth effect

### B. Header Section
- **Logo/Title:** "AetherPrompt"
- **Subtitle:** "AI-Powered Prompt Alchemy"
- **Entrance Animation:** Fade-in + slight upward slide (staggered)

### C. Input Area (Center Stage)
- **Container:** Glassmorphic box, padding-lg
- **Label:** "Raw Idea" with description text
- **Input:** Large textarea (min-height: 200px)
- **Placeholder:** Helpful example text
- **Hover Effect:** Slight glow intensification
- **Border Animation:** Subtle shimmer on focus

### D. Alchemy Sidebar (Enhancer Chips)
- **Container:** Glassmorphic column layout
- **Chips:** Individual toggle/selector cards
  - **Tone:** Dropdown (e.g., Professional, Casual, Creative)
  - **Role:** Dropdown (e.g., Expert, Beginner, Analyst)
  - **Constraints:** Toggle switches (e.g., Max 50 chars, Include Examples)
- **Hover Effect:** Scale up 1.05, increase glow
- **Stagger Animation:** Each chip cascades in with 50-100ms delay

### E. Build Button (THE HERO)
- **Size:** Large button (px-8 py-4, text-lg)
- **Position:** Full-width or wide within column
- **Styling:** Gradient background (indigo to violet)
- **Hover State:** 
  - Scale: 1.02
  - Shadow increase (neon glow effect)
  - Slight color shift
- **Click Feedback:** 
  - Scale: 0.98 (press effect)
  - Trigger output reveal
- **Fitts's Law Application:** 
  - Largest interactive element
  - Directly below input (minimized movement)
  - High contrast and visibility

### F. Output Section (Real-time Result)
- **Container:** Glassmorphic box with shimmering border effect
- **Content:** Display the "Structured Prompt" (generated/modified text)
- **Border Animation:** Gradient border that cycles through colors
- **Entrance Animation:** Reveal from bottom with fade-in
- **Copy Button:** 
  - Position: Bottom-right corner (leveraging screen edge)
  - Size: Medium (Fitts's infinite target principle)
  - On Copy: Toast notification + button color change feedback

---

## 4️⃣ Animation Strategy (Framer Motion)

### Global Animations
1. **Page Load:** 
   - Background mesh gradient initializes
   - Header fades in + slides down
   - Input area fades in
   - Sidebar cards stagger cascade in (delays: 0ms, 100ms, 200ms, 300ms)

2. **Hover Effects:**
   - All cards: `scale: 1.02`, increase blur glow
   - Buttons: `scale: 1.05` on hover, shadow glow

3. **Interactive Feedback:**
   - Build button click: `scale: 0.98` for 150ms
   - Copy button click: Pulse effect + brief color change

4. **Output Reveal:**
   - Trigger: Build button click
   - Animation: Slide up + fade-in (500ms)
   - Shimmering border: Infinite loop with gradient rotation

### Tailwind + Framer Motion Integration
- Use Tailwind for base styles
- Use Framer Motion for complex/choreographed animations
- Combine with `transition` utilities for simple hover effects

---

## 5️⃣ Technical Stack

| Tool | Version | Purpose |
|------|---------|---------|
| React | 19.x | Framework |
| Tailwind CSS | 4.x | Styling & glassmorphism utilities |
| Framer Motion | Latest | Advanced animations |
| JavaScript | ES2024 | Logic & interactivity |

### Setup Requirements
- Modern Node.js environment
- React 19 + Vite or similar bundler
- Tailwind CSS 4 configuration
- Framer Motion installed

---

## 6️⃣ Feature Specifications

### Input Processing
- **Raw Idea:** User types their initial prompt/concept
- **Enhancers:** 
  - Tone filter (listens to input, previews modifications)
  - Role assignment (adds contextual expertise)
  - Constraints (enforces length, format, structure)

### Output Generation
- **Mock Logic:** Combine raw input + enhancer settings
- **Display:** Show structured, formatted prompt
- **Copy Feature:** One-click clipboard copy

### Real-time Feedback
- Input validation (optional character count)
- Enhancer selection validation
- Output preview updates on enhancer change

---

## 7️⃣ Fitts's Law Application Points

| Element | Strategy | Rationale |
|---------|----------|-----------|
| **Build Button** | Make largest, place directly below input | Minimize movement time; primary CTA |
| **Copy Button** | Position at screen edge (bottom-right) | Infinite target area in corners |
| **Enhancer Chips** | Group vertically close together | Reduce distance between related tasks |
| **Input Textarea** | High contrast, large touch target | Easy to locate and interact with |

---

## 8️⃣ Responsive Design Strategy

### Breakpoints
- **Mobile (< 768px):** 
  - Single column layout
  - Stack sidebar below input
  - Maintain large button sizes
  
- **Tablet (768px - 1024px):** 
  - Grid adjusts to 1:1 ratio
  - Sidebar becomes narrower
  
- **Desktop (> 1024px):** 
  - Full 2-column layout (2:1 ratio)
  - Maximum width container (max-w-7xl)

---

## 9️⃣ File Structure (Proposed)

```
src/
├── components/
│   ├── Background.jsx
│   ├── Header.jsx
│   ├── InputArea.jsx
│   ├── AlchemySidebar.jsx
│   ├── EnhancerChip.jsx
│   ├── BuildButton.jsx
│   ├── OutputSection.jsx
│   └── CopyButton.jsx
├── hooks/
│   └── usePromptBuilder.js (state management)
├── styles/
│   └── globals.css (custom animations, gradients)
├── App.jsx
└── main.jsx
```

---

## 🔟 Development Phases

### Phase 1: Structure & Layout ✓
- [ ] Set up React + Tailwind + Framer Motion
- [ ] Create static layout structure
- [ ] Apply color palette & glassmorphism styles
- [ ] Import fonts (Space Grotesk, Inter)

### Phase 2: Animations ✓
- [ ] Background mesh gradient animation
- [ ] Component entrance animations
- [ ] Hover scale effects
- [ ] Output reveal animation
- [ ] Shimmering border effect

### Phase 3: Interactivity ✓
- [ ] Build button functionality
- [ ] Enhancer selector logic
- [ ] Real-time prompt generation
- [ ] Copy button with toast feedback

### Phase 4: Polish & Testing ✓
- [ ] Responsive design verification
- [ ] Animation smoothness check
- [ ] Browser compatibility
- [ ] Accessibility review

---

## 1️⃣1️⃣ Success Criteria

✅ Users find the Build button immediately (Fitts's Law)  
✅ Animations feel smooth (60fps target)  
✅ Glassmorphism effect visible on all containers  
✅ Output appears within 1 second of Build click  
✅ Copy button works with visual feedback  
✅ Responsive design works on mobile/tablet/desktop  
✅ No jank or layout shifts during animations  

---

## 1️⃣2️⃣ Optional Enhancements

- 🎨 **Logo Generation:** Use Nano Banana for custom app icon
- 📊 **Prompt History:** Save recent prompts
- 🎨 **Theme Toggle:** Dark/Light mode (though Nebula-Glass primarily dark)
- 💾 **Export:** Save prompts as JSON/TXT
- 🔄 **Undo/Redo:** State history management

---

## 📝 Next Steps

**AWAITING APPROVAL** ✍️

Once you approve this plan, I will:
1. Generate complete React component code
2. Set up Tailwind CSS 4 configuration
3. Implement all animations with Framer Motion
4. Create a working, deployable version
5. Record browser demo showing animations

**Any modifications or clarifications needed before proceeding?**

