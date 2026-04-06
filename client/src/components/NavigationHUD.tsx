import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

/**
 * NavigationHUD Component - Fixed Top Navigation
 * Design Philosophy: Cyberpunk Neon Constellation
 * 
 * Fixed glassmorphic navigation bar displaying system stats
 * Replaces the floating HUD card from Version 1.0
 */

export default function NavigationHUD() {
  const links = [
    { label: 'GitHub', href: 'https://github.com/Anya-Gupta-05', Icon: Github },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/anya-gupta-99024629b',
      Icon: Linkedin,
    },
    { label: 'Mail', href: 'mailto:guptaanya0502@gmail.com', Icon: Mail },
  ] as const;

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-xl border-b border-neon-green/20 scanlines"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        {/* Logo/Title */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <h1 className="text-lg md:text-xl font-mono font-bold text-neon-green neon-glow">
            Anya's Portfolio
          </h1>
        </motion.div>

        {/* Social Links */}
        <motion.div
          className="flex items-center gap-4 md:gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          {links.map(({ label, href, Icon }, idx) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-neon-green/20 bg-background/20 hover:bg-background/40 transition-colors"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.3 + idx * 0.1 }}
            >
              <Icon className="w-4 h-4 text-neon-green neon-glow" />
              <span className="hidden sm:inline text-xs font-mono font-semibold text-neon-green neon-glow">
                {label}
              </span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </motion.nav>
  );
}
