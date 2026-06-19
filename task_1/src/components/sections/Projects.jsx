import React from 'react';
import { motion } from 'framer-motion';
import { projects } from '../../data/content';
import { ExternalLink, GitBranch, CheckCircle } from 'lucide-react';

const Projects = () => {
  return (
    <section className="py-24 relative bg-beige/50" id="projects">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-navy">Projects</h2>
          <div className="w-20 h-1.5 bg-teal rounded-full mx-auto"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card group flex flex-col overflow-hidden bg-white hover:border-teal/30 transition-all duration-300"
            >
              <div className="p-8 flex-grow relative">
                
                <h3 className="text-2xl font-bold text-navy mb-1 relative z-10">{project.title}</h3>
                <p className="text-teal text-sm font-bold tracking-wide mb-6 relative z-10">{project.subtitle}</p>
                
                <p className="text-navy/70 mb-6 leading-relaxed relative z-10 font-medium">
                  {project.description}
                </p>

                <div className="space-y-2.5 mb-8 relative z-10">
                  {project.features.slice(0, 4).map((feature, idx) => (
                    <div key={idx} className="flex items-start text-sm text-navy/80 font-medium">
                      <CheckCircle size={16} className="text-teal mt-0.5 mr-2.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto relative z-10">
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map((tech, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-skyblue/30 text-navy rounded-md text-xs font-bold">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex space-x-4 border-t border-skyblue/30 pt-6">
                    <button className="flex items-center text-sm font-bold text-navy hover:text-teal transition-colors">
                      <GitBranch size={16} className="mr-2" />
                      Source Code
                    </button>
                    <button className="flex items-center text-sm font-bold text-navy hover:text-teal transition-colors">
                      <ExternalLink size={16} className="mr-2" />
                      Live Demo
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
