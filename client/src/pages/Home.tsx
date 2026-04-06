import { useRef, useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import NavigationHUD from '@/components/NavigationHUD';
import DualGalaxyMap from '@/components/DualGalaxyMap';
import ProjectCard from '@/components/ProjectCard';
import ProjectFilter from '@/components/ProjectFilter';
import ProjectModal from '@/components/ProjectModal';
import ProfessionalExperience from '@/components/ProfessionalExperience';
import { nodes, Node } from '@/lib/constellationData';

/**
 * Home Page - The Neural Observatory Version 4.0
 * Design Philosophy: Cyberpunk Neon Constellation
 * 
 * New layout:
 * 1. Fixed HUD Navigation Bar
 * 2. Dual Galaxy Constellation Map (Hero Section)
 * 3. Project Filter Tabs (All, Engineering, Research)
 * 4. Filtered Project Cards with modal overlay
 * 5. Centered modal for project details
 * 6. Professional Experience section
 */

export default function Home() {
  const projectRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const [activeFilter, setActiveFilter] = useState<'all' | 'engineering' | 'research'>('all');
  const [selectedProject, setSelectedProject] = useState<Node | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const engineeringOrder = ['node-b', 'node-d-face', 'node-d-hand', 'node-e-meme'] as const;
  const researchOrder = ['node-a'] as const;

  const orderedNodes = useMemo(() => {
    const byId = new Map(nodes.map((n) => [n.id, n]));
    const ordered = [...engineeringOrder, ...researchOrder]
      .map((id) => byId.get(id))
      .filter((n): n is (typeof nodes)[number] => Boolean(n));

    const seen = new Set(ordered.map((n) => n.id));
    const remaining = nodes.filter((n) => !seen.has(n.id));
    return [...ordered, ...remaining];
  }, []);

  const filteredNodes = useMemo(() => {
    if (activeFilter === 'all') return orderedNodes;
    return orderedNodes.filter((node) => node.cluster === activeFilter);
  }, [orderedNodes, activeFilter]);

  const handleNodeClick = (nodeId: string) => {
    const element = projectRefs.current[nodeId];
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCardClick = (node: Node) => {
    setSelectedProject(node);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden scanlines">
      {/* Fixed Navigation HUD */}
      <NavigationHUD />

      {/* Main Content with top padding for fixed nav */}
      <div className="pt-16">
        {/* Profile Section */}
        <motion.section
          className="px-4 md:px-6 py-10 md:py-14"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div className="flex justify-center md:justify-start">
              <div
                className="w-[150px] h-[150px] rounded-full border border-neon-green bg-background/30"
                aria-label="Profile picture"
              >
                <img 
                  src="/profile_img.jpeg" 
                  alt="Anya Gupta" 
                  className="w-full h-full rounded-full object-cover border-2 border-[#06B6D4] shadow-[0_0_15px_rgba(6,182,212,0.3)]"
                />
              </div>
            </div>

            <div className="space-y-3 md:space-y-4 font-sans">
              <h2 className="text-3xl md:text-4xl font-semibold text-foreground">
                Anya Gupta
              </h2>
              <div className="space-y-3 md:space-y-4">
                <div className="space-y-1">
                  <p className="text-xs font-mono text-muted-foreground/70 tracking-wider">
                    EDUCATION
                  </p>
                  <p className="text-lg md:text-xl text-foreground">Manipal University Jaipur</p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-mono text-muted-foreground/70 tracking-wider">
                    DEGREE
                  </p>
                  <p className="text-lg md:text-xl text-foreground">B.Tech (AI &amp; ML)</p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-mono text-muted-foreground/70 tracking-wider">
                    ACADEMIC DETAILS
                  </p>
                  <p className="text-lg md:text-xl text-foreground">
                    CGPA <span className="font-semibold">8.6/10.0</span> | 6th Semester
                  </p>
                </div>

                <div className="space-y-1">
                  <p className="text-xs font-mono text-muted-foreground/70 tracking-wider">
                    EXPERIENCE
                  </p>
                  <p className="text-lg md:text-xl text-foreground">
                    IT Intern at Intenics{' '}
                    <a
                      href="#professional-experience"
                      className="text-[#06B6D4] hover:text-[#06B6D4]/80 transition-colors font-semibold"
                      onClick={(e) => {
                        e.preventDefault();
                        const element = document.getElementById('professional-experience');
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        }
                      }}
                    >
                      (Click to know more)
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Constellations Section Title */}
        <motion.section
          className="text-center px-4"
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-mono font-bold text-neon-green neon-glow mb-2">
            The Constellations
          </h2>
          <p className="text-sm md:text-base text-muted-foreground">
            Click any node to explore the project details
          </p>
        </motion.section>

        {/* Hero Section - Dual Galaxy Map */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <DualGalaxyMap onNodeClick={handleNodeClick} />
        </motion.section>

        {/* Project Cards Section */}
        <motion.section
          className="bg-gradient-to-b from-background/50 to-background mt-[120px]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="py-12">
            <div className="max-w-7xl mx-auto px-4 md:px-6">
              {/* Project Filter Tabs */}
              <ProjectFilter activeFilter={activeFilter} onFilterChange={setActiveFilter} />

              {/* Filtered Project Cards */}
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 lg:gap-8"
                key={activeFilter}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {filteredNodes.map((node, idx) => (
                  <div
                    key={node.id}
                    ref={(el) => {
                      if (el) projectRefs.current[node.id] = el;
                    }}
                  >
                    <ProjectCard 
                      node={node} 
                      index={idx} 
                      onCardClick={handleCardClick}
                    />
                  </div>
                ))}
              </motion.div>

              {/* Empty State */}
              {filteredNodes.length === 0 && (
                <motion.div
                  className="text-center py-12"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-muted-foreground font-mono">No projects found in this category.</p>
                </motion.div>
              )}
            </div>
          </div>
        </motion.section>

        {/* Professional Experience Section */}
        <ProfessionalExperience />

        {/* Footer */}
        <motion.footer
          className="py-12 text-center text-xs font-mono text-muted-foreground/60 border-t border-neon-green/10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p>Anya's Portfolio • Built with React • Designed for the Future</p>
        </motion.footer>
      </div>

      {/* Project Modal */}
      <ProjectModal 
        node={selectedProject} 
        isOpen={isModalOpen} 
        onClose={handleCloseModal}
      />

      {/* Background Gradient Overlay */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-green/5 via-transparent to-neon-blue/5" />
      </div>
    </div>
  );
}
