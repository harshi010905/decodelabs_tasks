import React from 'react';
import { motion } from 'framer-motion';
import { achievements } from '../../data/content';
import { Award } from 'lucide-react';

const Achievements = () => {
  return (
    <section className="py-24 relative" id="achievements">
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-navy">Achievements</h2>
          <div className="w-20 h-1.5 bg-teal rounded-full mx-auto"></div>
        </motion.div>

        <div className="glass-card bg-white p-8 md:p-12 shadow-sm border border-skyblue/30">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-10">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start space-x-3 group"
              >
                <div className="mt-1 flex-shrink-0">
                  <Award size={18} className="text-teal" />
                </div>
                <span className="text-sm font-semibold text-navy/80 group-hover:text-navy transition-colors">
                  {achievement}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
