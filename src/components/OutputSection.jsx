import { motion, AnimatePresence } from 'framer-motion'
import CopyButton from './CopyButton'
import { Sparkles, Share2 } from 'lucide-react'

export default function OutputSection({ output, isVisible, isLoading }) {
  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
    exit: {
      opacity: 0,
      y: 30,
      transition: { duration: 0.3 },
    },
  }

  const contentVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.5, delay: 0.2 },
    },
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="w-full mt-14"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="w-6 h-6 text-nebula-violet" />
              <h2 className="font-space-grotesk text-3xl font-bold text-white">
                Your Structured Prompt
              </h2>
            </div>
            <p className="text-gray-400 text-sm font-inter">Crafted with precision. Ready to use.</p>
          </motion.div>

          <motion.div
            variants={contentVariants}
            className="relative glass p-6 rounded-2xl shimmer-border group"
            style={{
              borderWidth: '2px',
              borderImage: 'linear-gradient(90deg, #4F46E5, #7C3AED) 1',
            }}
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-nebula-violet/20 to-transparent rounded-bl-2xl pointer-events-none opacity-50"></div>

            <pre className="text-gray-100 font-mono text-sm whitespace-pre-wrap break-words relative z-10 bg-transparent p-4 rounded-md overflow-x-auto">{output}</pre>

            <CopyButton text={output} />
          </motion.div>

          {/* Output Stats */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6 grid grid-cols-3 gap-4"
          >
            <div className="glass p-4 rounded-lg text-center">
              <p className="text-gray-400 text-xs font-inter uppercase tracking-wide">Characters</p>
              <p className="text-white font-bold text-2xl mt-2">{output.length}</p>
            </div>
            <div className="glass p-4 rounded-lg text-center">
              <p className="text-gray-400 text-xs font-inter uppercase tracking-wide">Words</p>
              <p className="text-white font-bold text-2xl mt-2">{output.split(/\s+/).filter(Boolean).length}</p>
            </div>
            <div className="glass p-4 rounded-lg text-center">
              <p className="text-gray-400 text-xs font-inter uppercase tracking-wide">Paragraphs</p>
              <p className="text-white font-bold text-2xl mt-2">{output.split('\n\n').length}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
