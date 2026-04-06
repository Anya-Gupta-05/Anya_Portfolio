import { motion, AnimatePresence } from 'framer-motion';
import { X, Github } from 'lucide-react';
import { Node } from '@/lib/constellationData';

/**
 * ProjectModal Component
 * Design Philosophy: Cyberpunk Neon Constellation
 * 
 * Centered modal overlay for detailed project information:
 * - Darkened, blurred backdrop
 * - Smooth animations
 * - Close button (X)
 * - Full project details with metrics and tech stack
 */

interface ProjectModalProps {
  node: Node | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({ node, isOpen, onClose }: ProjectModalProps) {
  if (!node) return null;

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
    },
    exit: { opacity: 0, scale: 0.95, y: 20 },
  };

  const keyMetrics = [...(node.impact ? [node.impact] : []), ...node.keyMetrics];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40 backdrop-blur-md bg-black/40"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={onClose}
          >
            <motion.div
              className="relative w-full max-w-2xl rounded-lg border glassmorphic overflow-hidden max-h-[90vh] overflow-y-auto"
              style={{
                borderColor: `${node.color}40`,
                background: `${node.glowColor}`,
              }}
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 p-2 rounded-lg bg-background/40 hover:bg-background/60 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>

              {/* Content */}
              <div className="p-6 md:p-8 space-y-6">
                {/* Header: Title & GitHub Link */}
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] font-mono text-muted-foreground/70 tracking-wider mb-2">
                        {node.cluster === 'engineering' ? 'ENGINEERING' : 'RESEARCH'} • {node.category.toUpperCase()}
                      </p>
                      <h2 className="text-2xl md:text-3xl font-mono font-bold" style={{ color: node.color }}>
                        {node.title}
                      </h2>
                    </div>
                  </div>

                  {/* GitHub Link */}
                  {node.githubUrl && (
                    <a
                      href={node.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-mono font-semibold transition-colors hover:text-[#06B6D4]"
                      style={{ color: node.color }}
                    >
                      <Github className="w-4 h-4" />
                      View on GitHub
                    </a>
                  )}
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-neon-green/20 via-neon-green/5 to-transparent" />

                {/* Purpose/Description */}
                <div className="space-y-2">
                  <p className="text-xs font-mono text-muted-foreground/70 tracking-wider">PURPOSE</p>
                  <p className="text-base md:text-lg text-foreground/90 leading-relaxed">{node.description}</p>
                </div>

                {/* Full Summary */}
                <div className="space-y-2">
                  <p className="text-xs font-mono text-muted-foreground/70 tracking-wider">ABOUT</p>
                  <p className="text-base text-foreground/80 leading-relaxed">{node.summary}</p>
                </div>

                {/* Tech Stack */}
                <div className="space-y-3">
                  <p className="text-xs font-mono text-muted-foreground/70 tracking-wider">TECH STACK</p>
                  <div className="flex flex-wrap gap-2">
                    {node.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-md text-xs md:text-sm font-mono font-semibold border"
                        style={{
                          borderColor: `${node.color}40`,
                          color: node.color,
                          background: `${node.glowColor}`,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="space-y-3">
                  <p className="text-xs font-mono text-muted-foreground/70 tracking-wider">KEY METRICS</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {keyMetrics.map((metric) => (
                      <div
                        key={metric}
                        className="p-3 rounded-lg border"
                        style={{
                          borderColor: `${node.color}30`,
                          background: `${node.glowColor}`,
                        }}
                      >
                        <p className="text-sm md:text-base font-mono text-foreground/90">• {metric}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* X-Factor */}
                <div className="space-y-3 pt-2 border-t border-neon-green/10">
                  <p className="text-xs font-mono text-muted-foreground/70 tracking-wider">ENGINEERING X-FACTOR</p>
                  <p className="text-base text-foreground/90 leading-relaxed">• {node.xFactor}</p>
                </div>

                {/* Status Badge */}
                {node.status === 'ongoing' && (
                  <div className="pt-2 border-t border-neon-green/10">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full border text-xs font-mono font-semibold"
                      style={{
                        borderColor: 'rgba(6, 182, 212, 0.4)',
                        color: '#06B6D4',
                        background: 'rgba(6, 182, 212, 0.1)',
                      }}
                    >
                      ONGOING
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
