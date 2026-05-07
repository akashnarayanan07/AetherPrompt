import { motion } from 'framer-motion'

export default function EnhancerChip({ label, options, value, onChange, icon: Icon }) {
  const chipVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
        delay: 0.4 + i * 0.1,
      },
    }),
    hover: {
      scale: 1.02,
      boxShadow: '0 12px 40px rgba(124, 58, 237, 0.25)',
    },
  }

  return (
    <motion.div
      custom={0}
      variants={chipVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      className="glass p-5 rounded-xl"
    >
      <div className="flex items-center gap-2 mb-3">
        {Icon && <Icon className="w-5 h-5 text-nebula-violet" />}
        <label className="font-space-grotesk font-bold text-white text-sm">
          {label}
        </label>
      </div>

      <select
        value={value}
        onChange={onChange}
        className={`w-full px-4 py-3 bg-gradient-to-b from-white/10 to-white/5 border border-white/15 rounded-lg text-sm focus:outline-none transition-all duration-300 cursor-pointer font-inter font-medium ${
          value ? 'text-nebula-indigo' : 'text-white/80'
        }`}
        style={{
          backdropFilter: 'blur(10px)',
        }}
      >
        {options.map((option) => (
          <option
            key={option}
            value={option}
            className="bg-nebula-dark text-white hover:bg-nebula-indigo/50"
          >
            {option}
          </option>
        ))}
      </select>
    </motion.div>
  )
}
