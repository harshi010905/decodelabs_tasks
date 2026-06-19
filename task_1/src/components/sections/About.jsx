import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../../data/content';
import { CheckCircle2 } from 'lucide-react';

const About = () => {
  return (
    <section className="py-24 relative" id="about">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-navy">About Me</h2>
          <div className="w-20 h-1.5 bg-teal rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            {personalInfo.aboutText.map((paragraph, index) => (
              <p key={index} className="text-lg text-navy/80 leading-relaxed font-medium">
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass-card p-8 md:p-10 relative overflow-hidden"
          >
            {/* Subtle decorative background element */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-skyblue/40 rounded-full blur-[20px]"></div>
            
            <h3 className="text-2xl font-bold mb-8 text-navy tracking-wide">Core Traits</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
              {personalInfo.coreTraits.map((value, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index, duration: 0.5 }}
                  className="flex items-center space-x-3 group"
                >
                  <div className="p-1 rounded-full bg-skyblue/30 group-hover:bg-teal/20 transition-colors">
                    <CheckCircle2 size={18} className="text-teal" />
                  </div>
                  <span className="text-navy font-semibold group-hover:text-teal transition-colors">
                    {value}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
