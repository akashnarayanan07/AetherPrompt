import { motion } from 'framer-motion'
import EnhancerChip from './EnhancerChip'
import { Sparkles, User, Lock } from 'lucide-react'

export default function AlchemySidebar({ tone, setTone, role, setRole, constraint, setConstraint }) {
  const sidebarVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.4,
      },
    },
  }

  const titleVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <motion.div
      variants={sidebarVariants}
      initial="hidden"
      animate="visible"
      className="space-y-4 p-4 rounded-2xl"
      style={{
        border: '1px solid rgba(124,58,237,0.25)',
        boxShadow: '0 8px 40px rgba(124,58,237,0.06), inset 0 1px 0 rgba(255,255,255,0.02)',
        background: 'linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))',
        backdropFilter: 'blur(12px)'
      }}
    >
      <motion.div variants={titleVariants} className="mb-6">
        <h2 className="font-space-grotesk text-2xl font-bold text-white flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-nebula-violet" />
          Alchemy Controls
        </h2>
        <p className="text-gray-400 text-sm font-inter mt-2">
          Fine-tune your prompt's personality and style
        </p>
      </motion.div>

      <EnhancerChip
        label="Tone"
        options={['Professional', 'Casual', 'Creative', 'Academic', 'Technical', 'Casual Friendly', 'Assertive', 'Inspirational', 'Humorous', 'Poetic', 'Direct', 'Neutral', 'Sophisticated', 'Sympathetic', 'Energetic']}
        value={tone}
        onChange={(e) => setTone(e.target.value)}
        icon={Sparkles}
      />

      <EnhancerChip
        label="Role"
        options={['Expert', 'Beginner', 'Analyst', 'Educator', 'Strategist', 'Consultant', 'Journalist', 'Scientist', 'Creative Writer', 'Business Advisor', 'Technical Lead', 'Life Coach']}
        value={role}
        onChange={(e) => setRole(e.target.value)}
        icon={User}
      />

      <EnhancerChip
        label="Constraint"
        options={['No Limit', 'Concise (50 words)', 'Brief (100 words)', 'Medium (200 words)', 'Detailed (500 words)', 'Comprehensive (1000+ words)', 'One Sentence', 'Bullet Points Only', 'Paragraph Format']}
        value={constraint}
        onChange={(e) => setConstraint(e.target.value)}
        icon={Lock}
      />

      {/* Info Box */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="glass p-4 mt-6 border border-white/10 rounded-xl"
      >
        <p className="text-xs text-gray-300 font-inter leading-relaxed">
          ✨ <span className="text-nebula-violet font-semibold">Pro Tip:</span> Mix and match different tone and role combinations for unique prompt personalities. Each selection cascades through your output for cohesive results.
        </p>
      </motion.div>
    </motion.div>
  )
}
