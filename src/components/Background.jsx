import { motion } from 'framer-motion'

export default function Background() {
  return (
    <>
      {/* Static Dark Background with Premium Gradient */}
      <div className="fixed inset-0 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 pointer-events-none z-0" />
      
      {/* Animated Mesh Gradient Overlay */}
      <motion.div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: 'radial-gradient(at 20% 50%, rgba(79, 70, 229, 0.12) 0px, transparent 50%), radial-gradient(at 80% 80%, rgba(124, 58, 237, 0.12) 0px, transparent 50%)',
        }}
        animate={{
          background: [
            'radial-gradient(at 20% 50%, rgba(79, 70, 229, 0.12) 0px, transparent 50%), radial-gradient(at 80% 80%, rgba(124, 58, 237, 0.12) 0px, transparent 50%)',
            'radial-gradient(at 80% 50%, rgba(124, 58, 237, 0.12) 0px, transparent 50%), radial-gradient(at 20% 20%, rgba(79, 70, 229, 0.12) 0px, transparent 50%)',
            'radial-gradient(at 20% 50%, rgba(79, 70, 229, 0.12) 0px, transparent 50%), radial-gradient(at 80% 80%, rgba(124, 58, 237, 0.12) 0px, transparent 50%)',
          ],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      />

      {/* Premium Decorative Gradient Orbs */}
      <motion.div
        className="fixed top-[-15%] left-[-5%] w-96 h-96 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur-3xl pointer-events-none z-0"
        animate={{
          opacity: [0.08, 0.12, 0.08],
          scale: [1, 1.15, 1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      
      <motion.div
        className="fixed bottom-[-10%] right-[-5%] w-96 h-96 bg-gradient-to-l from-pink-600 to-purple-600 rounded-full blur-3xl pointer-events-none z-0"
        animate={{
          opacity: [0.08, 0.12, 0.08],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      {/* Additional accent orb */}
      <motion.div
        className="fixed top-1/2 right-1/3 w-72 h-72 bg-gradient-to-b from-blue-500 to-cyan-600 rounded-full blur-3xl pointer-events-none z-0"
        animate={{
          opacity: [0.05, 0.1, 0.05],
          scale: [1, 1.08, 1],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />
    </>
  )
}
