import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Node } from '@/lib/constellationData';

/**
 * ProjectDetail Component
 * Design Philosophy: Cyberpunk Neon Constellation
 * 
 * Right-side panel showing detailed project information with:
 * - SHAP-style feature importance visualization
 * - Key metrics and technologies
 * - Interactive hover states
 * - Smooth entrance animations
 */

interface ProjectDetailProps {
  node: Node;
  onClose: () => void;
}

export default function ProjectDetail({ node, onClose }: ProjectDetailProps) {
  const color = node.color;
  const glowColor = node.glowColor;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <motion.div
      className="h-full flex flex-col p-6 md:p-8 bg-gradient-to-b from-card/80 to-background/50"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.3 }}
      variants={containerVariants}
    >
      {/* Header */}
      <motion.div
        className="flex items-start justify-between mb-6 pb-4 border-b border-neon-green/20"
        variants={itemVariants}
      >
        <div className="flex-1">
          <motion.div
            className="inline-block px-3 py-1 rounded-full text-xs font-mono font-semibold mb-3"
            style={{
              background: `${glowColor}`,
              color: color,
              border: `1px solid ${color}`,
            }}
            whileHover={{ scale: 1.05 }}
          >
            {node.category.toUpperCase()}
          </motion.div>

          <motion.h2
            className="text-2xl md:text-3xl font-mono font-bold mb-2"
            style={{ color: color }}
            variants={itemVariants}
          >
            {node.title}
          </motion.h2>

          <motion.p
            className="text-sm text-muted-foreground"
            variants={itemVariants}
          >
            {node.description}
          </motion.p>
        </div>

        <motion.button
          onClick={onClose}
          className="ml-4 p-2 hover:bg-muted rounded-lg transition-colors"
          aria-label="Close panel"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <X className="w-5 h-5" />
        </motion.button>
      </motion.div>

      {/* Key Metrics - SHAP Style */}
      <motion.div className="mb-8" variants={itemVariants}>
        <motion.h3
          className="text-sm font-mono font-bold text-neon-green mb-4 tracking-wider"
          variants={itemVariants}
        >
          [KEY_METRICS]
        </motion.h3>

        <motion.div className="space-y-3" variants={containerVariants}>
          {node.keyMetrics.map((metric, idx) => (
            <motion.div
              key={idx}
              className="flex items-start gap-3"
              variants={itemVariants}
            >
              {/* SHAP-style bar */}
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <motion.div
                    className="h-1 rounded-full"
                    style={{ background: color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${60 + idx * 10}%` }}
                    transition={{ duration: 0.6, delay: 0.4 + idx * 0.1 }}
                  />
                </div>
                <p className="text-xs text-foreground leading-relaxed">{metric}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Impact Statement */}
      {node.impact && (
        <motion.div
          className="mb-8 p-4 rounded-lg border"
          style={{
            background: `${glowColor}`,
            borderColor: color,
          }}
          variants={itemVariants}
          whileHover={{ scale: 1.02 }}
        >
          <p className="text-xs font-mono text-muted-foreground mb-1">BUSINESS_IMPACT</p>
          <p className="text-lg font-mono font-bold" style={{ color: color }}>
            {node.impact}
          </p>
        </motion.div>
      )}

      {/* Technologies - Feature Importance */}
      <motion.div className="flex-1" variants={itemVariants}>
        <motion.h3
          className="text-sm font-mono font-bold text-neon-blue mb-4 tracking-wider"
          variants={itemVariants}
        >
          [TECH_STACK]
        </motion.h3>

        <motion.div className="flex flex-wrap gap-2" variants={containerVariants}>
          {node.technologies.map((tech, idx) => (
            <motion.div
              key={tech}
              className="px-3 py-2 rounded-lg text-xs font-mono font-semibold border glassmorphic-blue"
              style={{
                borderColor: `${color}40`,
                color: '#06B6D4',
              }}
              variants={itemVariants}
              whileHover={{
                scale: 1.05,
                boxShadow: `0 0 20px ${color}`,
              }}
            >
              {tech}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Footer */}
      <motion.div
        className="mt-8 pt-4 border-t border-neon-green/20 text-xs text-muted-foreground/60 font-mono"
        variants={itemVariants}
      >
        <p>Click to explore • Hover for details</p>
      </motion.div>
    </motion.div>
  );
}
