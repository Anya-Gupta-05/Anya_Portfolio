import { motion } from 'framer-motion';

/**
 * ProfessionalExperience Component
 * Design Philosophy: Cyberpunk Neon Constellation
 * 
 * Showcases professional internship experience with:
 * - Glassmorphic card styling
 * - Cyan (#06B6D4) accents
 * - Technical architecture details
 * - Impact metrics
 * - Performance specifications
 */

export default function ProfessionalExperience() {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <motion.section
      id="professional-experience"
      className="px-4 md:px-6 py-16 md:py-20 border-t border-neon-green/10"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div
          className="text-center mb-12 md:mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-mono font-bold text-neon-green neon-glow mb-2">
            Professional Experience
          </h2>
          <p className="text-sm md:text-base text-muted-foreground">
            Real-world engineering and impact
          </p>
        </motion.div>

        {/* Experience Card */}
        <motion.div
          className="max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div
            className="rounded-lg border glassmorphic p-6 md:p-8 space-y-6"
            style={{
              borderColor: 'rgba(6, 182, 212, 0.4)',
              background: 'rgba(6, 182, 212, 0.05)',
            }}
          >
            {/* Role Header */}
            <motion.div variants={itemVariants} className="space-y-2">
              <p className="text-xs font-mono text-muted-foreground/70 tracking-wider">
                ROLE
              </p>
              <h3 className="text-2xl md:text-3xl font-mono font-bold text-[#06B6D4]">
                IT Intern at Intenics Pvt. Limited
              </h3>
            </motion.div>

            {/* Project */}
            <motion.div variants={itemVariants} className="space-y-2 pt-2 border-t border-neon-green/10">
              <p className="text-xs font-mono text-muted-foreground/70 tracking-wider">
                PROJECT
              </p>
              <p className="text-lg md:text-xl text-foreground font-semibold">IMANAGE</p>
            </motion.div>

            {/* Architecture */}
            <motion.div variants={itemVariants} className="space-y-3 pt-2 border-t border-neon-green/10">
              <p className="text-xs font-mono text-muted-foreground/70 tracking-wider">
                ARCHITECTURE
              </p>
              <p className="text-base md:text-lg text-foreground/90 leading-relaxed">
                Built a React Native and FastAPI biometric attendance app using{' '}
                <span className="text-[#06B6D4] font-semibold">FaceNet512 embeddings</span> and{' '}
                <span className="text-[#06B6D4] font-semibold">FAISS vector search</span> for workforce tracking.
              </p>
            </motion.div>

            {/* Impact */}
            <motion.div variants={itemVariants} className="space-y-3 pt-2 border-t border-neon-green/10">
              <p className="text-xs font-mono text-muted-foreground/70 tracking-wider">
                IMPACT
              </p>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-[#06B6D4] mt-2 flex-shrink-0" />
                <p className="text-base md:text-lg text-foreground/90">
                  Reduced manual attendance processing time by{' '}
                  <span className="text-[#06B6D4] font-semibold">40%</span>, significantly cutting administrative overhead
                </p>
              </div>
            </motion.div>

            {/* Performance */}
            <motion.div variants={itemVariants} className="space-y-3 pt-2 border-t border-neon-green/10">
              <p className="text-xs font-mono text-muted-foreground/70 tracking-wider">
                PERFORMANCE
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-background/40">
                  <div className="w-1 h-8 bg-[#06B6D4] rounded-full" />
                  <div>
                    <p className="text-xs font-mono text-muted-foreground/70">Recognition Speed</p>
                    <p className="text-lg font-mono font-bold text-[#06B6D4]">&lt;1.5s</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-background/40">
                  <div className="w-1 h-8 bg-[#06B6D4] rounded-full" />
                  <div>
                    <p className="text-xs font-mono text-muted-foreground/70">Time Reduction</p>
                    <p className="text-lg font-mono font-bold text-[#06B6D4]">40%</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Tech Stack */}
            <motion.div variants={itemVariants} className="space-y-3 pt-2 border-t border-neon-green/10">
              <p className="text-xs font-mono text-muted-foreground/70 tracking-wider">
                TECH STACK
              </p>
              <div className="flex flex-wrap gap-2">
                {['React Native', 'FastAPI', 'FaceNet512', 'FAISS', 'Python', 'OpenCV'].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-md text-xs md:text-sm font-mono font-semibold border"
                    style={{
                      borderColor: 'rgba(6, 182, 212, 0.4)',
                      color: '#06B6D4',
                      background: 'rgba(6, 182, 212, 0.08)',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
