import { motion } from 'framer-motion';
import { nodes } from '@/lib/constellationData';

/**
 * LinearDataFeed Component
 * Design Philosophy: Cyberpunk Neon Constellation
 * 
 * Mobile-responsive vertical timeline view of projects
 * Collapses constellation map into a linear data feed
 */

interface LinearDataFeedProps {
  selectedNodeId: string | null;
  onNodeSelect: (nodeId: string) => void;
}

export default function LinearDataFeed({
  selectedNodeId,
  onNodeSelect,
}: LinearDataFeedProps) {
  return (
    <div className="w-full h-full overflow-y-auto bg-background p-4 md:p-6">
      <motion.div
        className="max-w-2xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <motion.div
          className="mb-8 pb-6 border-b border-neon-green/20"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-3xl md:text-4xl font-mono font-bold text-neon-green neon-glow mb-2">
            NEURAL OBSERVATORY
          </h1>
          <p className="text-sm text-muted-foreground">
            Research Portfolio of Anya Gupta
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="space-y-6">
          {nodes.map((node, idx) => {
            const isSelected = selectedNodeId === node.id;
            const isAI = node.category === 'ai' || node.category === 'urban';

            return (
              <motion.div
                key={node.id}
                className="relative"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
              >
                {/* Timeline connector */}
                {idx < nodes.length - 1 && (
                  <motion.div
                    className="absolute left-6 top-16 w-0.5 h-12 bg-gradient-to-b from-neon-green/50 to-transparent"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.5, delay: idx * 0.1 + 0.3 }}
                  />
                )}

                {/* Timeline dot */}
                <motion.div
                  className="absolute left-2 top-2 w-9 h-9 rounded-full border-2 flex items-center justify-center cursor-pointer"
                  style={{
                    borderColor: node.color,
                    background: isSelected ? node.color : 'transparent',
                  }}
                  whileHover={{ scale: 1.2 }}
                  onClick={() => onNodeSelect(node.id)}
                >
                  <motion.div
                    className="w-3 h-3 rounded-full"
                    style={{ background: node.color }}
                    animate={{
                      scale: isSelected ? [1, 1.5, 1] : 1,
                      opacity: isSelected ? [1, 0.5, 1] : 0.6,
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: isSelected ? Infinity : 0,
                    }}
                  />
                </motion.div>

                {/* Card */}
                <motion.div
                  className="ml-20 p-4 rounded-lg border glassmorphic cursor-pointer"
                  style={{
                    borderColor: isSelected ? node.color : `${node.color}40`,
                    background: isSelected
                      ? `${node.glowColor}`
                      : 'rgba(10, 10, 10, 0.5)',
                  }}
                  whileHover={{
                    scale: 1.02,
                    boxShadow: `0 0 20px ${node.glowColor}`,
                  }}
                  onClick={() => onNodeSelect(node.id)}
                >
                  {/* Category badge */}
                  <div className="flex items-center gap-2 mb-2">
                    <motion.div
                      className="inline-block px-2 py-1 rounded text-xs font-mono font-bold"
                      style={{
                        background: `${node.glowColor}`,
                        color: node.color,
                        border: `1px solid ${node.color}`,
                      }}
                    >
                      {node.category.toUpperCase()}
                    </motion.div>
                  </div>

                  {/* Title */}
                  <h3
                    className="text-lg md:text-xl font-mono font-bold mb-2"
                    style={{ color: node.color }}
                  >
                    {node.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground mb-3">
                    {node.description}
                  </p>

                  {/* Key metrics preview */}
                  <div className="mb-3 space-y-1">
                    {node.keyMetrics.slice(0, 2).map((metric, midx) => (
                      <p key={midx} className="text-xs text-foreground/70">
                        • {metric}
                      </p>
                    ))}
                    {node.keyMetrics.length > 2 && (
                      <p className="text-xs text-muted-foreground">
                        +{node.keyMetrics.length - 2} more metrics
                      </p>
                    )}
                  </div>

                  {/* Impact badge */}
                  {node.impact && (
                    <motion.div
                      className="p-2 rounded bg-muted/50 border border-neon-green/20"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <p className="text-xs font-mono text-muted-foreground mb-1">
                        IMPACT
                      </p>
                      <p
                        className="text-sm font-mono font-bold"
                        style={{ color: node.color }}
                      >
                        {node.impact}
                      </p>
                    </motion.div>
                  )}

                  {/* Tech stack preview */}
                  <div className="mt-3 flex flex-wrap gap-1">
                    {node.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2 py-1 rounded border"
                        style={{
                          borderColor: `${node.color}40`,
                          color: node.color,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                    {node.technologies.length > 3 && (
                      <span className="text-xs px-2 py-1 text-muted-foreground">
                        +{node.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <motion.div
          className="mt-12 pt-6 border-t border-neon-green/20 text-center text-xs text-muted-foreground/60 font-mono"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <p>TAP TO EXPLORE • SWIPE TO NAVIGATE</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
