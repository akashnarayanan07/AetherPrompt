import { motion } from 'framer-motion'
import { Image, GitBranch, BookOpen, Code, PenTool } from 'lucide-react'

const intentConfig = {
  IMAGE: {
    label: 'Image Generation',
    icon: Image,
    gradient: 'from-pink-500 to-rose-500',
    glow: 'rgba(236, 72, 153, 0.3)',
    bg: 'rgba(236, 72, 153, 0.12)',
    border: 'rgba(236, 72, 153, 0.3)',
  },
  FLOWCHART: {
    label: 'Diagram / Flowchart',
    icon: GitBranch,
    gradient: 'from-cyan-500 to-blue-500',
    glow: 'rgba(6, 182, 212, 0.3)',
    bg: 'rgba(6, 182, 212, 0.12)',
    border: 'rgba(6, 182, 212, 0.3)',
  },
  STUDY: {
    label: 'Study / Explanation',
    icon: BookOpen,
    gradient: 'from-amber-500 to-orange-500',
    glow: 'rgba(245, 158, 11, 0.3)',
    bg: 'rgba(245, 158, 11, 0.12)',
    border: 'rgba(245, 158, 11, 0.3)',
  },
  CODE: {
    label: 'Code / Technical',
    icon: Code,
    gradient: 'from-emerald-500 to-green-500',
    glow: 'rgba(16, 185, 129, 0.3)',
    bg: 'rgba(16, 185, 129, 0.12)',
    border: 'rgba(16, 185, 129, 0.3)',
  },
  WRITING: {
    label: 'General Writing',
    icon: PenTool,
    gradient: 'from-violet-500 to-purple-500',
    glow: 'rgba(139, 92, 246, 0.3)',
    bg: 'rgba(139, 92, 246, 0.12)',
    border: 'rgba(139, 92, 246, 0.3)',
  },
}

export default function IntentBadge({ intent }) {
  const config = intentConfig[intent]
  if (!config) return null
  const Icon = config.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="mb-8 flex items-center gap-4"
    >
      {/* Pulse dot */}
      <motion.div
        className={`w-3 h-3 rounded-full bg-gradient-to-r ${config.gradient}`}
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Badge */}
      <motion.div
        className="flex items-center gap-3 px-5 py-2.5 rounded-full backdrop-blur-xl"
        style={{
          background: config.bg,
          border: `1px solid ${config.border}`,
          boxShadow: `0 8px 32px ${config.glow}`,
        }}
        whileHover={{
          scale: 1.05,
          boxShadow: `0 12px 40px ${config.glow}`,
        }}
      >
        <Icon className="w-4 h-4 text-white" />
        <span className="text-sm font-semibold font-space-grotesk text-white tracking-wide">
          Detected Intent:
        </span>
        <span className={`text-sm font-bold font-space-grotesk bg-gradient-to-r ${config.gradient} bg-clip-text text-transparent`}>
          {config.label}
        </span>
      </motion.div>
    </motion.div>
  )
}
