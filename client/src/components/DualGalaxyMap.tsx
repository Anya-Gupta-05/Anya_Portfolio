import { motion } from 'framer-motion';

/**
 * DualGalaxyMap Component - Version 2.0
 * Design Philosophy: Cyberpunk Neon Constellation
 * 
 * Engineering constellation only:
 * - Engineering Systems: TrustFill, IMANAGE FACE, Hand Sign Detection + Full-Stack AI hub
 */

interface DualGalaxyMapProps {
  onNodeClick: (nodeId: string) => void;
}

type GalaxyNodeKind = 'project' | 'hub' | 'tech';

type GalaxyNode = {
  id: string;
  kind: GalaxyNodeKind;
  label: string;
  x: number;
  y: number;
  r: number;
  clickable: boolean;
};

type Filament = {
  from: string;
  to: string;
};

const CYAN = '#06B6D4';

function findNode(nodes: GalaxyNode[], id: string) {
  return nodes.find((n) => n.id === id);
}

function Galaxy({
  title,
  subtitle,
  nodes,
  filaments,
  onNodeClick,
}: {
  title: string;
  subtitle: string;
  nodes: GalaxyNode[];
  filaments: Filament[];
  onNodeClick: (nodeId: string) => void;
}) {
  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-neon-green/20 bg-background/20 backdrop-blur">
      <div className="px-4 pt-4 pb-2">
        <p className="text-xs font-mono text-muted-foreground/70 tracking-wider">{title}</p>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>

      <div className="relative w-full h-80 md:h-[420px]">
        <svg className="w-full h-full" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid meet">
          <defs>
            <radialGradient id={`node-fill-${title}`} cx="30%" cy="30%">
              <stop offset="0%" stopColor="rgba(6, 182, 212, 0.85)" />
              <stop offset="100%" stopColor="rgba(6, 182, 212, 0.08)" />
            </radialGradient>

            <filter id={`glow-${title}`}>
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background stars */}
          {Array.from({ length: 18 }).map((_, i) => (
            <motion.circle
              key={`star-${title}-${i}`}
              cx={Math.random() * 600}
              cy={Math.random() * 420}
              r={Math.random() * 1.3}
              fill="rgba(245, 245, 245, 0.25)"
              animate={{ opacity: [0.15, 0.45, 0.15] }}
              transition={{ duration: 3 + Math.random() * 3, repeat: Infinity }}
            />
          ))}

          {/* Cyan pulsing filaments */}
          {filaments.map((f, idx) => {
            const from = findNode(nodes, f.from);
            const to = findNode(nodes, f.to);
            if (!from || !to) return null;

            return (
              <motion.g key={`filament-${title}-${idx}`}>
                <motion.line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={CYAN}
                  strokeWidth="2"
                  opacity="0.15"
                  filter={`url(#glow-${title})`}
                />
                <motion.line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={CYAN}
                  strokeWidth="1"
                  strokeDasharray="6,6"
                  animate={{ strokeDashoffset: [0, -24], opacity: [0.25, 0.8, 0.25] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                />
              </motion.g>
            );
          })}

          {/* Nodes */}
          {nodes.map((n) => {
            const isHub = n.kind === 'hub';
            const labelDy = n.kind === 'tech' ? 18 : 22;

            return (
              <motion.g
                key={n.id}
                style={{ cursor: n.clickable ? 'pointer' : 'default' }}
                onClick={() => (n.clickable ? onNodeClick(n.id) : undefined)}
              >
                <motion.circle
                  cx={n.x}
                  cy={n.y}
                  r={n.r + (isHub ? 12 : 10)}
                  fill="none"
                  stroke={CYAN}
                  strokeWidth="1"
                  opacity="0.14"
                  animate={{ r: [n.r + (isHub ? 12 : 10), n.r + (isHub ? 16 : 14), n.r + (isHub ? 12 : 10)] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                />

                <motion.circle
                  cx={n.x}
                  cy={n.y}
                  r={n.r}
                  fill={`url(#node-fill-${title})`}
                  stroke={CYAN}
                  strokeWidth={isHub ? 2.5 : 2}
                  opacity={isHub ? 0.9 : 0.8}
                  filter={`url(#glow-${title})`}
                  whileHover={n.clickable ? { r: n.r + 2 } : undefined}
                  transition={{ duration: 0.15 }}
                />

                <motion.text
                  x={n.x}
                  y={n.y + labelDy}
                  textAnchor="middle"
                  fill="rgba(245, 245, 245, 0.75)"
                  fontSize={n.kind === 'tech' ? 11 : 12}
                  fontFamily="'IBM Plex Mono', monospace"
                  fontWeight={isHub ? 700 : 600}
                  style={{ pointerEvents: 'none', userSelect: 'none' }}
                >
                  {n.label}
                </motion.text>
              </motion.g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

export default function DualGalaxyMap({ onNodeClick }: DualGalaxyMapProps) {
  // Project card IDs (smooth-scroll targets)
  const ENGINEERING = {
    trustfill: 'node-b',
    imanage: 'node-d-face',
    hand: 'node-d-hand',
    meme: 'node-e-meme',
  } as const;

  const engineeringNodes: GalaxyNode[] = [
    { id: ENGINEERING.trustfill, kind: 'project', label: 'TrustFill', x: 160, y: 120, r: 18, clickable: true },
    { id: ENGINEERING.imanage, kind: 'project', label: 'IMANAGE FACE', x: 120, y: 260, r: 18, clickable: true },
    { id: ENGINEERING.hand, kind: 'project', label: 'Hand Signs', x: 220, y: 300, r: 18, clickable: true },
    { id: ENGINEERING.meme, kind: 'project', label: 'AI Meme Gen', x: 190, y: 70, r: 18, clickable: true },
    { id: 'hub-fullstack-ai', kind: 'hub', label: 'Full-Stack AI', x: 300, y: 210, r: 20, clickable: false },
    { id: 'tech-python', kind: 'tech', label: 'Python', x: 470, y: 110, r: 14, clickable: false },
    { id: 'tech-fastapi', kind: 'tech', label: 'FastAPI', x: 500, y: 220, r: 14, clickable: false },
    { id: 'tech-yolov8', kind: 'tech', label: 'YOLOv8', x: 460, y: 320, r: 14, clickable: false },
  ];

  const engineeringFilaments: Filament[] = [
    // Project -> central hub
    { from: ENGINEERING.trustfill, to: 'hub-fullstack-ai' },
    { from: ENGINEERING.imanage, to: 'hub-fullstack-ai' },
    { from: ENGINEERING.hand, to: 'hub-fullstack-ai' },
    { from: ENGINEERING.meme, to: 'hub-fullstack-ai' },
    // Specialization links (project -> tech)
    { from: ENGINEERING.trustfill, to: 'tech-python' },
    { from: ENGINEERING.trustfill, to: 'tech-fastapi' },
    { from: ENGINEERING.imanage, to: 'tech-python' },
    { from: ENGINEERING.hand, to: 'tech-python' },
    { from: ENGINEERING.hand, to: 'tech-yolov8' },
    { from: ENGINEERING.meme, to: 'tech-python' },
    { from: ENGINEERING.meme, to: 'tech-fastapi' },
  ];

  return (
    <div className="relative w-full bg-gradient-to-b from-background via-background to-background/50">
      <div className="grid grid-cols-1 gap-4 md:gap-6">
        <Galaxy
          title="Engineering Systems"
          subtitle="TrustFill, IMANAGE FACE, Hand Sign Detection, AI Meme Generator"
          nodes={engineeringNodes}
          filaments={engineeringFilaments}
          onNodeClick={onNodeClick}
        />
      </div>

      {/* Instructions */}
      <motion.div
        className="text-center py-6 text-xs font-mono text-muted-foreground/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <p>HOVER TO EXPLORE • CLICK TO NAVIGATE</p>
      </motion.div>
    </div>
  );
}
