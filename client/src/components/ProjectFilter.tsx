import { motion } from 'framer-motion';
import { useMemo } from 'react';

/**
 * ProjectFilter Component
 * Design Philosophy: Cyberpunk Neon Constellation
 * 
 * Tab-based filtering for project categories:
 * - All: Display all projects
 * - Engineering: Show engineering cluster projects
 * - Research: Show research cluster projects
 */

interface ProjectFilterProps {
  activeFilter: 'all' | 'engineering' | 'research';
  onFilterChange: (filter: 'all' | 'engineering' | 'research') => void;
}

const FILTER_OPTIONS = [
  { id: 'all', label: 'All Projects', count: null },
  { id: 'engineering', label: 'Engineering', count: null },
  { id: 'research', label: 'Research', count: null },
] as const;

export default function ProjectFilter({ activeFilter, onFilterChange }: ProjectFilterProps) {
  const containerVariants = useMemo(
    () => ({
      hidden: { opacity: 0, y: -10 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: 0.4,
          staggerChildren: 0.05,
        },
      },
    }),
    []
  );

  const itemVariants = useMemo(
    () => ({
      hidden: { opacity: 0, scale: 0.95 },
      visible: {
        opacity: 1,
        scale: 1,
        transition: { duration: 0.3 },
      },
    }),
    []
  );

  return (
    <motion.div
      className="flex items-center justify-center gap-3 md:gap-4 mb-8 md:mb-10 flex-wrap"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {FILTER_OPTIONS.map((option) => (
        <motion.button
          key={option.id}
          variants={itemVariants}
          onClick={() => onFilterChange(option.id as 'all' | 'engineering' | 'research')}
          className={`relative px-4 md:px-6 py-2 md:py-2.5 rounded-lg font-mono text-sm md:text-base font-semibold transition-all duration-200 border`}
          style={{
            borderColor: activeFilter === option.id ? '#06B6D4' : 'rgba(6, 182, 212, 0.2)',
            color: activeFilter === option.id ? '#06B6D4' : '#999999',
            background: activeFilter === option.id ? 'rgba(6, 182, 212, 0.1)' : 'transparent',
          }}
          whileHover={{
            borderColor: '#06B6D4',
            color: '#06B6D4',
            scale: 1.05,
          }}
          whileTap={{ scale: 0.98 }}
        >
          {/* Animated background glow for active tab */}
          {activeFilter === option.id && (
            <motion.div
              className="absolute inset-0 rounded-lg pointer-events-none"
              style={{
                background: 'rgba(6, 182, 212, 0.05)',
                boxShadow: '0 0 20px rgba(6, 182, 212, 0.3)',
              }}
              layoutId="activeTabGlow"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          )}

          <span className="relative z-10">{option.label}</span>
        </motion.button>
      ))}
    </motion.div>
  );
}
