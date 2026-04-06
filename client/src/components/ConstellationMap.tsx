import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { nodes as projectNodes } from '@/lib/constellationData';

/**
 * ConstellationMap Component
 * Design Philosophy: Cyberpunk Neon Constellation
 * 
 * Interactive SVG constellation map with:
 * - Glassmorphic stellar nodes (project spheres)
 * - Pulsing data filaments (connections)
 * - Mouse parallax effects
 * - Hover interactions
 */

interface ConstellationMapProps {
  selectedNodeId: string | null;
  onNodeSelect: (nodeId: string) => void;
}

export default function ConstellationMap({
  selectedNodeId,
  onNodeSelect,
}: ConstellationMapProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!svgRef.current) return;
      const rect = svgRef.current.getBoundingClientRect();
      setMousePos({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const parallaxOffset = {
    x: (mousePos.x - 0.5) * 20,
    y: (mousePos.y - 0.5) * 20,
  };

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

  type Filament = { from: string; to: string };

  const CYAN = '#06B6D4';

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
    { from: ENGINEERING.trustfill, to: 'hub-fullstack-ai' },
    { from: ENGINEERING.imanage, to: 'hub-fullstack-ai' },
    { from: ENGINEERING.hand, to: 'hub-fullstack-ai' },
    { from: ENGINEERING.meme, to: 'hub-fullstack-ai' },
    { from: ENGINEERING.trustfill, to: 'tech-python' },
    { from: ENGINEERING.trustfill, to: 'tech-fastapi' },
    { from: ENGINEERING.imanage, to: 'tech-python' },
    { from: ENGINEERING.hand, to: 'tech-python' },
    { from: ENGINEERING.hand, to: 'tech-yolov8' },
    { from: ENGINEERING.meme, to: 'tech-python' },
    { from: ENGINEERING.meme, to: 'tech-fastapi' },
  ];

  const allProjectsById = new Set(projectNodes.map((n) => n.id));

  const handleSelect = (id: string) => {
    if (!allProjectsById.has(id)) return;
    onNodeSelect(id);
  };

  const getIsSelected = (id: string) => selectedNodeId === id;

  const renderGalaxy = (
    title: string,
    subtitle: string,
    nodes: GalaxyNode[],
    filaments: Filament[]
  ) => {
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

            {/* Filaments */}
            {filaments.map((f, idx) => {
              const from = nodes.find((n) => n.id === f.from);
              const to = nodes.find((n) => n.id === f.to);
              if (!from || !to) return null;

              const deemphasize =
                selectedNodeId &&
                from.kind === 'project' &&
                from.id !== selectedNodeId &&
                to.kind !== 'project';

              return (
                <motion.g key={`filament-${title}-${idx}`} opacity={deemphasize ? 0.25 : 1}>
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
              const isSelected = n.kind === 'project' && getIsSelected(n.id);
              const isHovered = hoveredNodeId === n.id;
              const isHub = n.kind === 'hub';
              const labelDy = n.kind === 'tech' ? 18 : 22;
              const clickable = n.clickable && n.kind === 'project';

              const opacity =
                selectedNodeId && n.kind === 'project' && !isSelected ? 0.4 : 1;

              return (
                <motion.g
                  key={n.id}
                  transform={`translate(${parallaxOffset.x}, ${parallaxOffset.y})`}
                  style={{ cursor: clickable ? 'pointer' : 'default' }}
                  onMouseEnter={() => setHoveredNodeId(n.id)}
                  onMouseLeave={() => setHoveredNodeId(null)}
                  onClick={() => (clickable ? handleSelect(n.id) : undefined)}
                  opacity={opacity}
                >
                  <motion.circle
                    cx={n.x}
                    cy={n.y}
                    r={n.r + (isHub ? 12 : 10) + (isSelected ? 6 : 0)}
                    fill="none"
                    stroke={CYAN}
                    strokeWidth="1"
                    opacity="0.14"
                    animate={{
                      r: [
                        n.r + (isHub ? 12 : 10) + (isSelected ? 6 : 0),
                        n.r + (isHub ? 16 : 14) + (isSelected ? 6 : 0),
                        n.r + (isHub ? 12 : 10) + (isSelected ? 6 : 0),
                      ],
                    }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                  />

                  <motion.circle
                    cx={n.x}
                    cy={n.y}
                    r={isHovered && clickable ? n.r + 2 : isSelected ? n.r + 2 : n.r}
                    fill={`url(#node-fill-${title})`}
                    stroke={CYAN}
                    strokeWidth={isHub ? 2.5 : 2}
                    opacity={isHub ? 0.9 : 0.8}
                    filter={`url(#glow-${title})`}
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
  };

  return (
    <div className="grid grid-cols-1 gap-4 md:gap-6">
      {renderGalaxy(
        'Engineering Systems',
        'TrustFill, IMANAGE FACE, Hand Sign Detection, AI Meme Generator',
        engineeringNodes,
        engineeringFilaments
      )}
    </div>
  );
}
