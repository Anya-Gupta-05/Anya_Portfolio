/**
 * Constellation Data Structure - Version 2.1
 * Design Philosophy: Experimentalist Aesthetic
 * 
 * Two distinct galaxy clusters (side-by-side):
 * - Research Laboratory: EEG Study, Microclimate Study
 * - Engineering Systems: TrustFill, IMANAGE FACE, YOLOv8
 */

export interface Node {
  id: string;
  title: string;
  category: 'ai' | 'biosignal' | 'urban' | 'vision';
  cluster: 'research' | 'engineering';
  x: number;
  y: number;
  description: string;
  summary: string;
  keyMetrics: string[];
  technologies: string[];
  xFactor: string;
  githubUrl?: string;
  impact?: string;
  status?: 'ongoing' | 'completed';
  color: string;
  glowColor: string;
}

export interface Connection {
  from: string;
  to: string;
  technology: string;
}

export const nodes: Node[] = [
  // Research Laboratory (Left Cluster)
  {
    id: 'node-a',
    title: 'The Neurophysiology of OM',
    category: 'biosignal',
    cluster: 'research',
    x: 20,
    y: 35,
    description: 'EEG Research - Bio-Signal Lab',
    summary: 'Analyzing neural oscillations during meditation to quantify brain organizational stability. Uses Higuchi Fractal Dimension and Spectral Entropy for non-linear dynamics.',
    keyMetrics: [
      'Higuchi Fractal Dimension Analysis',
      'Time-Synchronized Backward-Tolerance Mapping',
      'Alpha/Theta Wave Characterization',
      'Meditation State Detection',
    ],
    technologies: ['Python', 'EEG Signal Processing', 'Scipy', 'NumPy', 'MNE-Python', 'Matplotlib'],
    xFactor: 'Non-Linear Dynamics: Uses Higuchi Fractal Dimension (HFD) and Spectral Entropy to measure the brain\'s organizational stability during \'OM\' chanting.',
    status: 'ongoing',
    color: '#06B6D4',
    glowColor: 'rgba(6, 182, 212, 0.3)',
  },

  // Engineering Systems (Right Cluster)
  {
    id: 'node-b',
    title: 'TrustFill: Multi-Model RAG',
    category: 'ai',
    cluster: 'engineering',
    x: 80,
    y: 35,
    description: 'Agentic Architecture - Multi-Model RAG System',
    summary: 'Intelligent document orchestration leveraging Gemini 1.5 for context extraction and Llama 3.1 on Groq for sub-second summarization.',
    keyMetrics: [
      'Manifest V3 DOM Orchestration',
      'LPU Hardware Routing',
      'Gemini 1.5 + Llama 3.1 Integration',
      'Sub-second Response Time',
    ],
    technologies: ['FastAPI', 'Python', 'Gemini 1.5', 'Llama 3.1', 'RAG', 'LangChain'],
    xFactor: 'Multi-Model Routing: Uses Gemini 1.5 for context-heavy extraction and Llama 3.1 on Groq for sub-second summarization.',
    githubUrl: 'https://github.com/Anya-Gupta-05/TrustFill',
    impact: '$108k Annual ROI',
    status: 'completed',
    color: '#06B6D4',
    glowColor: 'rgba(6, 182, 212, 0.3)',
  },
  {
    id: 'node-d-face',
    title: 'IMANAGE FACE',
    category: 'vision',
    cluster: 'engineering',
    x: 80,
    y: 55,
    description: 'Facial Recognition - ArcFace Technology',
    summary: 'Real-time facial recognition system reducing manual attendance time by 40%. Achieved <1.5s latency through optimized embeddings and vector search.',
    keyMetrics: [
      'ArcFace Deep Learning Model',
      '<1.5s Latency',
      'Real-time Face Detection & Recognition',
      '40% Reduction in Manual Attendance Time',
    ],
    technologies: ['Python', 'ArcFace', 'PyTorch', 'OpenCV', 'ONNX', 'DeepFace'],
    xFactor: 'Latency Optimization: Achieved <1.5s recognition by pairing FaceNet512 embeddings with FAISS vector search.',
    githubUrl: 'https://github.com/Anya-Gupta-05/Facial_Recognition_App',
    impact: '40% Time Reduction',
    color: '#06B6D4',
    glowColor: 'rgba(6, 182, 212, 0.3)',
  },
  {
    id: 'node-d-hand',
    title: 'YOLOv8 Hand Sign Detection',
    category: 'vision',
    cluster: 'engineering',
    x: 80,
    y: 75,
    description: 'Gesture Recognition - Hand Sign System',
    summary: 'Real-time hand gesture recognition achieving 92% mAP. Enables intuitive human-computer interaction through multi-hand tracking.',
    keyMetrics: [
      'YOLOv8 Object Detection',
      '92% mAP (Mean Average Precision)',
      'Real-time Processing',
      'Multi-hand Tracking',
    ],
    technologies: ['Python', 'YOLOv8', 'PyTorch', 'OpenCV', 'NumPy', 'Pandas'],
    xFactor: 'Gesture Recognition: Enables intuitive human-computer interaction through multi-hand tracking with 92% accuracy.',
    githubUrl: 'https://github.com/Anya-Gupta-05/Hand_Sign_Detection_',
    color: '#06B6D4',
    glowColor: 'rgba(6, 182, 212, 0.3)',
  },
  {
    id: 'node-e-meme',
    title: 'AI Meme Generator',
    category: 'ai',
    cluster: 'engineering',
    x: 80,
    y: 90,
    description: 'Generative UX - Meme creation pipeline',
    summary:
      'A compact pipeline that turns templates + prompts into shareable memes with guardrails, fast iteration, and consistent typography.',
    keyMetrics: [
      'Template-conditioned generation',
      'Fast prompt iteration loop',
      'Brand-consistent styling',
      'Share-ready output formatting',
    ],
    technologies: ['Python', 'FastAPI', 'Prompt Engineering', 'Image Processing'],
    xFactor:
      'High-throughput creative loop: keeps generation deterministic enough for consistent meme formatting while enabling rapid prompt exploration.',
    githubUrl: 'https://github.com/Anya-Gupta-05/AI_Meme_Generator',
    status: 'ongoing',
    color: '#06B6D4',
    glowColor: 'rgba(6, 182, 212, 0.3)',
  },
];

export const connections: Connection[] = [
  // Engineering Systems connections
  { from: 'node-b', to: 'node-d-face', technology: 'Python' },
  { from: 'node-d-face', to: 'node-d-hand', technology: 'ML Models' },
];

/**
 * Get nodes by cluster
 */
export function getNodesByCluster(cluster: 'research' | 'engineering'): Node[] {
  return nodes.filter(node => node.cluster === cluster);
}

/**
 * Get node by ID
 */
export function getNodeById(id: string): Node | undefined {
  return nodes.find(node => node.id === id);
}

/**
 * Get connections for a specific node
 */
export function getNodeConnections(nodeId: string): Connection[] {
  return connections.filter(conn => conn.from === nodeId || conn.to === nodeId);
}

/**
 * Get connected nodes
 */
export function getConnectedNodes(nodeId: string): Node[] {
  const conns = getNodeConnections(nodeId);
  const connectedIds = conns
    .map(conn => conn.from === nodeId ? conn.to : conn.from)
    .filter(id => id !== nodeId);
  
  return connectedIds
    .map(id => getNodeById(id))
    .filter((node): node is Node => node !== undefined);
}
