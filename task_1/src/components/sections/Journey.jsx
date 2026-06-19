import React from 'react';
import { motion } from 'framer-motion';
import { milestones } from '../../data/content';
import { Target } from 'lucide-react';

const Journey = () => {
  return (
    <section className="py-24 relative" id="journey">
      <div className="max-w-3xl mx-auto px-6 md:px-12 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-navy">Journey Map</h2>
          <div className="w-20 h-1.5 bg-teal rounded-full mx-auto"></div>
        </motion.div>

        <div className="space-y-6">
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="flex items-center"
            >
              <div className="mr-6 flex-shrink-0 relative">
                <div className="w-10 h-10 rounded-full bg-skyblue/30 flex items-center justify-center relative z-10">
                  <Target size={16} className="text-teal" />
                </div>
                {/* Connecting Line */}
                {index !== milestones.length - 1 && (
                  <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-0.5 h-6 bg-skyblue"></div>
                )}
              </div>
              <div className="glass-card bg-white flex-grow p-4 hover:border-skyblue transition-colors shadow-sm">
                <p className="text-navy font-bold">{milestone}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Journey;
