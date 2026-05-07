import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Background from './components/Background'
import Header from './components/Header'
import InputArea from './components/InputArea'
import AlchemySidebar from './components/AlchemySidebar'
import AINexus from './components/AINexus'
import BuildButton from './components/BuildButton'
import OutputSection from './components/OutputSection'
import IntentBadge from './components/IntentBadge'

export default function App() {
  const [rawInput, setRawInput] = useState('')
  const [tone, setTone] = useState('Professional')
  const [role, setRole] = useState('Expert')
  const [constraint, setConstraint] = useState('No Limit')
  const [output, setOutput] = useState('')
  const [isVisible, setIsVisible] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isCrafting, setIsCrafting] = useState(false)
  const [detectedIntent, setDetectedIntent] = useState(null)

  // ──────────────────────────────────────────────
  // STEP 1: Intent Classification
  // ──────────────────────────────────────────────
  const classifyIntent = (text) => {
    const lower = text.toLowerCase()

    // Image Generation
    if (/\b(image|photo|picture|illustration|render|visual|portrait|scene|landscape|character|draw|painting|poster|wallpaper|concept art|photorealistic|anime|ghibli|cinematic|thumbnail|avatar|icon design|logo|3d render|digital art)\b/i.test(lower)) {
      return 'IMAGE'
    }

    // Diagram / Flowchart
    if (/\b(flowchart|diagram|chart|graph|mermaid|node|flow|structure|tree|map|network|workflow|pipeline|architecture diagram|sequence diagram|er diagram|uml|mind map|org chart)\b/i.test(lower)) {
      return 'FLOWCHART'
    }

    // Code / Technical
    if (/\b(code|script|function|algorithm|program|api|debug|implement|build|develop|html|css|javascript|python|react|node|database|sql|regex|class|component|endpoint|deploy|docker|git|terminal|cli|npm|package|server|backend|frontend|fullstack|bug fix|refactor)\b/i.test(lower)) {
      return 'CODE'
    }

    // Study / Explanation
    if (/\b(explain|study|learn|understand|concept|definition|theory|principle|how does|what is|why does|tutorial|lesson|teach|educate|overview|introduction|fundamentals|basics|beginner|guide|crash course|summary|cheat sheet|revision|notes)\b/i.test(lower)) {
      return 'STUDY'
    }

    // General Writing (default)
    return 'WRITING'
  }

  // ──────────────────────────────────────────────
  // STEP 2: Normalize Unknown / Fictional Terms
  // ──────────────────────────────────────────────
  const normalizeInput = (text) => {
    const fictionMap = [
      { pattern: /\bnano banana\b/gi, replacement: 'a futuristic banana-shaped nano-technology device' },
      { pattern: /\bquantum taco\b/gi, replacement: 'a taco-shaped quantum computing chip' },
      { pattern: /\bcyber puppy\b/gi, replacement: 'a cybernetically enhanced robotic puppy companion' },
      { pattern: /\bsky whale\b/gi, replacement: 'a colossal bioluminescent whale floating through the sky' },
      { pattern: /\brobo flower\b/gi, replacement: 'a mechanized robotic flower with metallic petals and LED stamens' },
      { pattern: /\bspace cat\b/gi, replacement: 'an astronaut cat floating in zero gravity inside a spacecraft' },
      { pattern: /\bmoon fish\b/gi, replacement: 'a translucent deep-space fish that dwells near lunar craters' },
      { pattern: /\bneon forest\b/gi, replacement: 'a dense cyberpunk forest with neon-glowing trees and holographic wildlife' },
      { pattern: /\bcloud city\b/gi, replacement: 'a utopian floating city suspended within cumulus clouds' },
      { pattern: /\bfire dragon\b/gi, replacement: 'a massive scaled dragon wreathed in flames with molten lava dripping from its maw' },
    ]

    let normalized = text
    for (const { pattern, replacement } of fictionMap) {
      normalized = normalized.replace(pattern, replacement)
    }
    return normalized
  }

  // ──────────────────────────────────────────────
  // STEP 3: Generate Prompt by Intent
  // ──────────────────────────────────────────────

  const generateImagePrompt = (input, tone) => {
    const styleMap = {
      'Professional': 'photorealistic, studio-lit',
      'Casual': 'casual, lifestyle photography',
      'Creative': 'surrealist, dreamlike',
      'Academic': 'scientific illustration, detailed',
      'Technical': 'technical visualization, blueprint-style',
      'Casual Friendly': 'warm, inviting, candid',
      'Assertive': 'bold, dramatic, high-contrast',
      'Inspirational': 'epic, awe-inspiring, cinematic',
      'Humorous': 'whimsical, playful, cartoonish',
      'Poetic': 'ethereal, soft focus, painterly',
      'Direct': 'clean, sharp, minimalist',
      'Neutral': 'balanced, natural lighting',
      'Sophisticated': 'elegant, luxury, haute couture',
      'Sympathetic': 'warm, emotional, soft lighting',
      'Energetic': 'vibrant, dynamic, action-packed',
    }

    const style = styleMap[tone] || 'cinematic, highly detailed'

    return `🎨 IMAGE GENERATION PROMPT

[Subject]: ${input}

[Style]: ${style}

[Full Prompt]:
${input}. Rendered in ${style} style. Environment: immersive, atmospheric scene with volumetric lighting and depth of field. Composition: rule of thirds, dynamic perspective with strong focal point. Lighting: golden hour key light with Rembrandt shaping, cool-blue rim light for dimensional separation. Textures: hyper-realistic surface details, subsurface scattering, environmental particles. Color grading: cinematic teal-orange palette with controlled HDR, deep shadows, and filmic highlight roll-off. Resolution: 4K, highly detailed, masterpiece quality. Atmosphere: subtle volumetric haze, ambient light diffusion, and environmental storytelling through background details.

[Negative Prompt Suggestions]:
blurry, low quality, distorted, deformed, watermark, text, logo, oversaturated, flat lighting, plastic skin

[Recommended Models]: DALL·E 3, Midjourney v6, Stable Diffusion XL`
  }

  const generateFlowchartPrompt = (input) => {
    return `📊 FLOWCHART / DIAGRAM PROMPT

[Concept]: ${input}

[Instructions]:
Design a detailed, logically structured flowchart for: ${input}.

Requirements:
• Format: Use Mermaid.js syntax for web-renderable output
• Nodes: Each decision point must have explicit Boolean outcomes (Yes/No or True/False)
• Branching: Define all conditional pathways with no ambiguous transitions
• Structure: Use top-down (TD) or left-right (LR) layout for readability
• Annotations: Label each node with concise, descriptive text
• Error Handling: Include exception pathways and fallback routines
• Visual Hierarchy: Color-code nodes by phase (Start → Process → Decision → End)
• Loops: Clearly mark iterative cycles with loop indicators

[Example Mermaid Skeleton]:
\`\`\`mermaid
graph TD
    A[Start: Define Input] --> B{Decision Point}
    B -- Yes --> C[Process Step 1]
    B -- No --> D[Alternative Path]
    C --> E{Validation Check}
    E -- Pass --> F[Output Result]
    E -- Fail --> G[Error Handler]
    G --> B
    D --> F
    F --> H[End]
\`\`\`

Adapt this skeleton to fit: "${input}". Ensure all edge cases are covered and the diagram is modular for future expansion.

[Recommended Tools]: Mermaid.js, Draw.io, Lucidchart, Excalidraw`
  }

  const generateStudyPrompt = (input) => {
    return `📚 STUDY / EXPLANATION PROMPT

[Topic]: ${input}

[Instructions]:
Provide a clear, comprehensive explanation of: ${input}.

Structure your response as follows:

1. **Simple Definition** — Explain the concept in 1-2 sentences that a beginner can understand.

2. **Key Points** — Break down the topic into 5-7 bullet points covering:
   • Core principles and fundamentals
   • How it works (mechanism / process)
   • Why it matters (significance / applications)
   • Common misconceptions
   • Related concepts

3. **Real-World Example** — Provide a practical, relatable analogy or real-world scenario that demonstrates this concept in action.

4. **Deep Dive (Optional)** — If relevant, include:
   • Historical context or origin
   • Mathematical formulas or technical specifications
   • Comparison with similar concepts
   • Current trends and future outlook

5. **Quick Summary** — End with a 2-3 sentence TL;DR recap.

Constraints:
• Use clear, jargon-free language (define technical terms when used)
• Include diagrams or visual descriptions where helpful
• Target audience: intermediate learner
• Prioritize accuracy and clarity over complexity`
  }

  const generateCodePrompt = (input) => {
    return `💻 CODE / TECHNICAL PROMPT

[Task]: ${input}

[Instructions]:
Write clean, production-ready code for: ${input}.

Requirements:
• **Language**: Choose the most appropriate language for the task (or specify if given)
• **Code Quality**: Clean, readable, well-structured code with proper naming conventions
• **Comments**: Add concise inline comments explaining key logic, not obvious lines
• **Error Handling**: Include try/catch blocks, input validation, and edge case handling
• **Best Practices**: Follow SOLID principles, DRY, and language-specific conventions
• **Output Format**:
  1. Brief explanation of the approach (2-3 sentences)
  2. Complete working code block
  3. Example usage / test case
  4. Time & space complexity analysis (if algorithmic)

• **Structure**:
\`\`\`
// 1. Imports / Dependencies
// 2. Constants / Configuration
// 3. Helper Functions
// 4. Main Logic
// 5. Export / Entry Point
\`\`\`

Constraints:
• Minimal dependencies — prefer native/standard library solutions
• Code must be copy-paste runnable without modification
• Include TypeScript types if applicable
• Follow security best practices (sanitize inputs, parameterized queries, etc.)

[Bonus]: If the task involves a UI, describe the expected visual result. If it involves data, show sample input/output.`
  }

  const generateWritingPrompt = (input, tone, role, constraint) => {
    const constraintGuide = {
      'No Limit': 'No word limit — write as comprehensively as needed.',
      'Concise (50 words)': 'Keep the response under 50 words.',
      'Brief (100 words)': 'Keep the response under 100 words.',
      'Medium (200 words)': 'Target approximately 200 words.',
      'Detailed (500 words)': 'Target approximately 500 words.',
      'Comprehensive (1000+ words)': 'Write 1000+ words with deep coverage.',
      'One Sentence': 'Respond in a single, powerful sentence.',
      'Bullet Points Only': 'Present all information as bullet points only.',
      'Paragraph Format': 'Write in well-structured paragraphs.',
    }

    return `✍️ GENERAL WRITING PROMPT

[Topic]: ${input}

[Role]: Act as a ${role}
[Tone]: ${tone}
[Constraint]: ${constraintGuide[constraint] || 'No specific constraint.'}

[Full Prompt]:
You are a ${role}. Write about: ${input}.

Requirements:
• **Tone**: Maintain a ${tone.toLowerCase()} voice throughout
• **Structure**: 
  - Opening hook that captures attention immediately
  - Clear thesis or central argument
  - Well-organized body with logical transitions
  - Compelling conclusion with a call-to-action or memorable takeaway
• **Quality**: 
  - Use vivid, precise language — avoid filler words
  - Support claims with examples, data, or analogies
  - Vary sentence length for rhythm and readability
  - Include at least one unexpected insight or perspective
• **Formatting**: 
  - Use headers and subheaders for sections
  - Bold key phrases for scannability
  - Include a TL;DR at the end if lengthy

${constraintGuide[constraint] || ''}

[Audience]: Tailor the vocabulary and depth to a general, educated audience. Define specialized terms.

[Output]: A single, polished, publication-ready piece of writing.`
  }

  // ──────────────────────────────────────────────
  // Main Generate Function
  // ──────────────────────────────────────────────
  const generateStructuredPrompt = async () => {
    if (!rawInput.trim()) {
      alert('Please enter a raw idea first!')
      return
    }
    setIsCrafting(true)
    setIsLoading(true)

    // Simulate processing delay
    setTimeout(() => {
      // Step 1: Classify intent
      const intent = classifyIntent(rawInput)
      setDetectedIntent(intent)

      // Step 2: Normalize unknown terms
      const normalizedInput = normalizeInput(rawInput)

      // Step 3: Generate based on intent
      let result = ''
      switch (intent) {
        case 'IMAGE':
          result = generateImagePrompt(normalizedInput, tone)
          break
        case 'FLOWCHART':
          result = generateFlowchartPrompt(normalizedInput)
          break
        case 'STUDY':
          result = generateStudyPrompt(normalizedInput)
          break
        case 'CODE':
          result = generateCodePrompt(normalizedInput)
          break
        case 'WRITING':
        default:
          result = generateWritingPrompt(normalizedInput, tone, role, constraint)
          break
      }

      setOutput(result)
      setIsVisible(true)
      setIsLoading(false)
      setIsCrafting(false)
    }, 1200)
  }

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      {/* Background */}
      <Background />

      {/* Main Content */}
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 flex flex-col items-center">
          {/* Header */}
          <div className="flex justify-center mb-12">
            <Header />
          </div>

          {/* Main Grid Layout */}
          {!isCrafting ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="w-full grid grid-cols-12 gap-12 mb-16 items-start"
            >
              {/* Left (3 cols) */}
              <div className="col-span-12 lg:col-span-3">
                <AlchemySidebar
                  tone={tone}
                  setTone={setTone}
                  role={role}
                  setRole={setRole}
                  constraint={constraint}
                  setConstraint={setConstraint}
                />
              </div>

              {/* Center (6 cols) */}
              <div className="col-span-12 lg:col-span-6">
                <div className="w-full px-2 lg:px-0">
                  <InputArea value={rawInput} onChange={(e) => setRawInput(e.target.value)} isLoading={isLoading || isCrafting} />
                  <BuildButton onClick={generateStructuredPrompt} isLoading={isLoading || isCrafting} />
                </div>
              </div>

              {/* Right (3 cols) */}
              <div className="col-span-12 lg:col-span-3">
                <AINexus highlighted={isVisible} />
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="w-full mb-16 flex flex-col items-center justify-center gap-6"
            >
              {/* Spinning orb animation */}
              <motion.div
                className="w-20 h-20 rounded-full"
                style={{
                  background: 'conic-gradient(from 0deg, #4F46E5, #7C3AED, #ec4899, #4F46E5)',
                  filter: 'blur(1px)',
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              />
              <motion.p
                className="text-white font-space-grotesk text-2xl tracking-widest"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                Analyzing & Crafting...
              </motion.p>
              <p className="text-gray-500 text-sm font-inter">
                Classifying intent • Normalizing terms • Building prompt
              </p>
            </motion.div>
          )}

          {/* Detected Intent Badge */}
          <AnimatePresence>
            {detectedIntent && isVisible && (
              <IntentBadge intent={detectedIntent} />
            )}
          </AnimatePresence>

          {/* Output Section */}
          <OutputSection output={output} isVisible={isVisible} isLoading={isLoading} />

          {/* Footer */}
          <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="mt-16 text-center border-t border-white/10 pt-8"
          >
            <p className="text-gray-500 text-sm font-inter">
              AetherPrompt © 2026 | Built with React, Tailwind CSS & Framer Motion
            </p>
            <p className="text-gray-600 text-xs font-inter mt-2">
              Advanced Prompt Engineering AI — 5 Intent Types • Smart Normalization • Model-Ready Output
            </p>
          </motion.footer>
        </div>
      </div>
    </div>
  )
}
