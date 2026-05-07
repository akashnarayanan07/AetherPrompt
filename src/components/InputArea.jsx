import { motion } from 'framer-motion'
import { Lightbulb } from 'lucide-react'

export default function InputArea({ value, onChange, isLoading }) {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut', delay: 0.3 },
    },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="h-full"
    >
      <div className="glass p-8 h-full flex flex-col">
        <div className="flex items-center gap-3 mb-4">
          <Lightbulb className="w-5 h-5 text-nebula-indigo" />
          <label className="font-space-grotesk text-xl font-bold text-white">
            Your Raw Idea
          </label>
        </div>
        {isLoading ? (
          <motion.div className="flex-1 flex items-center justify-center">
            <motion.p
              className="crafting text-white font-inter text-lg"
              animate={{ scale: [1, 1.03, 1], opacity: [0.95, 1, 0.95] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              Your idea is being crafted...
            </motion.p>
          </motion.div>
        ) : (
          <>
            <p className="text-gray-400 text-sm font-inter mb-5 leading-relaxed">
              Share your concept, question, or task. Be as detailed or as brief as you'd like—we'll refine it into something powerful.
            </p>

            <textarea
              value={value}
              onChange={onChange}
              placeholder="E.g., Create a step-by-step guide on machine learning for beginners, or Write a compelling product description for a sustainable water bottle..."
              className="flex-1 p-5 bg-gradient-to-b from-white/8 to-white/3 text-white placeholder-gray-500 border border-white/15 rounded-xl focus:outline-none transition-all duration-300 resize-none font-inter text-base leading-relaxed"
              style={{
                backdropFilter: 'blur(10px)',
              }}
            />
          </>
        )}

        <div className="flex justify-between items-center mt-4">
          <p className="text-xs text-gray-500 font-inter">
            {value.length} characters
          </p>
        </div>
      </div>
    </motion.div>
  )
}
