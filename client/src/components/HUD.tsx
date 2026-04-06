import { motion } from 'framer-motion';

/**
 * HUD Component - Dean's List Display
 * Design Philosophy: Cyberpunk Neon Constellation
 * 
 * Always-on-top Heads-Up Display showing Anya's current stats:
 * - B.Tech AI/ML degree
 * - CGPA 8.6/10.0
 * - Dean's List (Sem 6)
 * 
 * Features glassmorphic design with neon green accents and scanlines
 */

export default function HUD() {
  const stats = [
    { label: 'DEGREE', value: 'B.Tech AI/ML' },
    { label: 'CGPA', value: '8.6/10.0' },
    { label: 'STATUS', value: "Dean's List (Sem 6)" },
  ];

  return (
    <motion.div
      className="fixed top-4 right-4 z-50 md:top-6 md:right-6"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <div className="glassmorphic rounded-lg p-4 md:p-6 border border-neon-green/30 backdrop-blur-xl scanlines">
        {/* HUD Header */}
        <div className="mb-4 pb-3 border-b border-neon-green/20">
          <h3 className="text-xs md:text-sm font-mono font-bold text-neon-green neon-glow tracking-widest">
            [NEURAL_PROFILE]
          </h3>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-3 md:gap-4">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              className="flex flex-col gap-1"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + idx * 0.1 }}
            >
              <span className="text-xs font-mono text-muted-foreground/70 tracking-wider">
                {stat.label}
              </span>
              <span className="text-sm md:text-base font-mono font-semibold text-neon-green neon-glow">
                {stat.value}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Pulsing Indicator */}
        <motion.div
          className="mt-4 pt-3 border-t border-neon-green/20 flex items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <motion.div
            className="w-2 h-2 rounded-full bg-neon-green"
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <span className="text-xs font-mono text-muted-foreground/60">SYSTEM_ONLINE</span>
        </motion.div>
      </div>
    </motion.div>
  );
}
