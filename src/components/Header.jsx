import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export default function Header() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: -25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: 'easeOut' },
    },
  }

  return (
    <motion.div
      className="text-center mb-16 pt-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Icon Badge */}
      <motion.div
        variants={itemVariants}
        className="mb-6 flex justify-center"
      >
        <div className="flex items-center gap-2 px-4 py-2 glass rounded-full">
          <Sparkles className="w-4 h-4 text-nebula-violet" />
          <span className="text-sm font-inter text-gray-300">AI-Powered Alchemy</span>
        </div>
      </motion.div>

      {/* Logo/Title with Glow Effect */}
      <motion.div
        variants={itemVariants}
        className="mb-6 inline-block"
      >
        <h1 className="font-space-grotesk text-6xl md:text-7xl font-bold bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent drop-shadow-lg">
          AetherPrompt
        </h1>
      </motion.div>

      {/* Subtitle */}
      <motion.p
        variants={itemVariants}
        className="text-gray-200 text-xl md:text-2xl font-inter max-w-2xl mx-auto font-light tracking-wide"
      >
        Elevate Your Ideas Into Powerful Prompts
      </motion.p>

      {/* Description */}
      <motion.p
        variants={itemVariants}
        className="text-gray-400 text-base md:text-lg font-inter mt-4 max-w-3xl mx-auto leading-relaxed"
      >
        Transform raw thoughts into perfectly structured prompts with intelligent enhancements. Powered by precision, guided by style.
      </motion.p>

      {/* Stats Line */}
      <motion.div
        variants={itemVariants}
        className="mt-8 flex justify-center gap-8 text-center"
      >
        <div>
          <p className="text-2xl font-bold text-nebula-indigo">15+</p>
          <p className="text-xs text-gray-400 mt-1">Tone Options</p>
        </div>
        <div className="w-px bg-white/10"></div>
        <div>
          <p className="text-2xl font-bold text-nebula-violet">12+</p>
          <p className="text-xs text-gray-400 mt-1">Role Types</p>
        </div>
        <div className="w-px bg-white/10"></div>
        <div>
          <p className="text-2xl font-bold text-pink-400">8+</p>
          <p className="text-xs text-gray-400 mt-1">Constraints</p>
        </div>
      </motion.div>
    </motion.div>
  )
}
