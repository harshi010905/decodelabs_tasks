import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../../data/content';
import { Code, Layout, Server, Database, Cloud, TerminalSquare, BrainCircuit } from 'lucide-react';

const categoryIcons = {
  "Programming Languages": <Code className="text-teal" size={24} />,
  "Frontend": <Layout className="text-teal" size={24} />,
  "Backend": <Server className="text-teal" size={24} />,
  "Databases": <Database className="text-teal" size={24} />,
  "Cloud Computing": <Cloud className="text-teal" size={24} />,
  "DevOps": <TerminalSquare className="text-teal" size={24} />,
  "AI & Analytics": <BrainCircuit className="text-teal" size={24} />
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4 }
  }
};

const Skills = () => {
  return (
    <section className="py-24 relative bg-white/30" id="skills">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-navy">Technical Toolkit</h2>
          <div className="w-20 h-1.5 bg-teal rounded-full"></div>
          <p className="mt-6 text-navy/70 max-w-2xl text-lg font-medium">
            A comprehensive overview of the languages, frameworks, and tools I use to build scalable solutions.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, skillList], index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 bg-white border border-skyblue/30 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center space-x-4 mb-6">
                <div className="p-3 bg-skyblue/20 rounded-xl">
                  {categoryIcons[category]}
                </div>
                <h3 className="text-xl font-bold text-navy">{category}</h3>
              </div>

              <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2"
              >
                {skillList.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={itemVariants}
                    className="px-3 py-1.5 bg-beige text-navy text-sm font-semibold rounded-lg border border-transparent hover:border-skyblue transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
