import { motion } from 'framer-motion'
import { Wand2, Zap } from 'lucide-react'

export default function BuildButton({ onClick, isLoading }) {
  const buttonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut', delay: 0.5 },
    },
    hover: {
      scale: 1.03,
      boxShadow: '0 0 40px rgba(124, 58, 237, 0.7), 0 0 20px rgba(79, 70, 229, 0.5)',
    },
    tap: {
      scale: 0.97,
    },
  }

  return (
    <motion.button
      variants={buttonVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      whileTap="tap"
      onClick={onClick}
      disabled={isLoading}
      className="w-full py-5 px-8 mt-8 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-space-grotesk font-bold text-lg rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 glow group relative overflow-hidden"
      style={{
        boxShadow: '0 12px 40px rgba(79, 70, 229, 0.4)',
      }}
    >
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl opacity-0 group-hover:opacity-20"
        animate={{
          opacity: isLoading ? 0.1 : 0,
        }}
      />
      
      <div className="relative z-10 flex items-center justify-center gap-3">
        <motion.div
          animate={isLoading ? { rotate: 360 } : { rotate: 0 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        >
          {isLoading ? <Zap className="w-6 h-6" /> : <Wand2 className="w-6 h-6" />}
        </motion.div>
        <span>{isLoading ? 'Alchemizing Your Prompt...' : 'Craft Perfect Prompt'}</span>
      </div>
    </motion.button>
  )
}
