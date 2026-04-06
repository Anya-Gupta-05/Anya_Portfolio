import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Node } from '@/lib/constellationData';
import { Github } from 'lucide-react';

/**
 * ProjectCard Component - Version 3.0
 * Design Philosophy: Cyberpunk Neon Constellation
 * 
 * Clean project cards with:
 * - No 3D flip (replaced with modal)
 * - Click to open centered modal
 * - Tech stack badges
 * - Impact metrics
 * - Smooth hover animations
 */

interface ProjectCardProps {
  node: Node;
  index: number;
  onCardClick: (node: Node) => void;
}

export default function ProjectCard({ node, index, onCardClick }: ProjectCardProps) {
  const color = node.color;
  const glowColor = node.glowColor;

  const containerVariants = useMemo(
    () => ({
      hidden: { opacity: 0, y: 18 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.45,
          delay: index * 0.06,
        },
      },
    }),
    [index]
  );

  const purpose = node.description;

  const keyMetrics = useMemo(() => {
    const metrics = [...(node.impact ? [node.impact] : []), ...node.keyMetrics];
    return metrics.slice(0, 3);
  }, [node.impact, node.keyMetrics]);

  return (
    <motion.div
      className="w-full scroll-mt-24"
      id={node.id}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
    >
      <motion.button
        type="button"
        onClick={() => onCardClick(node)}
        className="relative w-full text-left rounded-lg border glassmorphic overflow-hidden p-5 md:p-6 flex flex-col justify-between transition-all duration-200 min-h-[240px]"
        style={{
          borderColor: `${color}40`,
          background: `${glowColor}`,
        }}
        whileHover={{ scale: 1.02, borderColor: `${color}80` }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Header: Category & Title */}
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-mono text-muted-foreground/70 tracking-wider">
                {node.cluster === 'engineering' ? 'ENGINEERING' : 'RESEARCH'} • {node.category.toUpperCase()}
              </p>
              <h3 className="mt-1 text-base md:text-lg font-mono font-bold truncate" style={{ color }}>
                {node.title}
              </h3>
            </div>

            {/* ONGOING Badge */}
            {node.status === 'ongoing' && (
              <span className="shrink-0 px-2 py-1 rounded-full border text-[11px] font-mono font-semibold whitespace-nowrap"
                style={{
                  borderColor: 'rgba(6, 182, 212, 0.4)',
                  color: '#06B6D4',
                  background: 'rgba(6, 182, 212, 0.1)',
                }}
              >
                ONGOING
              </span>
            )}
          </div>

          {/* Purpose */}
          <p className="text-sm text-muted-foreground line-clamp-2">{purpose}</p>
        </div>

        {/* Key Metrics */}
        <div className="space-y-3 mt-4">
          <div className="space-y-1.5">
            {keyMetrics.map((metric) => (
              <p key={metric} className="text-xs md:text-sm font-mono text-foreground/80">
                • {metric}
              </p>
            ))}
          </div>

          {/* Footer: GitHub Link & CTA */}
          <div className="flex items-center justify-between gap-3 pt-3 border-t border-neon-green/10">
            {node.githubUrl && (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold" style={{ color }}>
                <Github className="w-3.5 h-3.5" />
                GitHub
              </span>
            )}
            <span className="text-[11px] font-mono text-muted-foreground/60">Click for details</span>
          </div>
        </div>
      </motion.button>
    </motion.div>
  );
}
