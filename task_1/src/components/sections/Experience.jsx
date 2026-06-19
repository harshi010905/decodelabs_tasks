import React from 'react';
import { motion } from 'framer-motion';
import { experiences } from '../../data/content';
import { Briefcase, Calendar } from 'lucide-react';

const Experience = () => {
  return (
    <section className="py-24 relative" id="experience">
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-navy">Experience</h2>
          <div className="w-20 h-1.5 bg-teal rounded-full mx-auto"></div>
        </motion.div>

        <div className="relative">
          {/* Timeline central line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-skyblue/50 rounded-full"></div>

          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative flex flex-col md:flex-row items-center justify-between mb-16 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Timeline Node */}
              <div className="absolute left-[-10px] md:left-1/2 transform md:-translate-x-1/2 w-6 h-6 bg-white border-4 border-teal rounded-full z-10"></div>

              {/* Content Card */}
              <div className={`w-full md:w-5/12 pl-8 md:pl-0 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                <div className="glass-card bg-white p-8 hover:shadow-md transition-shadow">
                  <div className={`flex items-center space-x-2 text-teal mb-3 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                    <Briefcase size={18} />
                    <span className="font-bold tracking-wider text-sm uppercase">{exp.company}</span>
                  </div>
                  
                  <h3 className="text-xl md:text-2xl font-bold text-navy mb-2">{exp.role}</h3>
                  
                  {exp.duration && (
                     <div className={`flex items-center text-navy/60 text-sm font-medium mb-6 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                      <Calendar size={14} className="mr-1.5" />
                      <span>{exp.duration}</span>
                    </div>
                  )}
                  
                  {exp.project && (
                    <p className="text-sm font-bold text-navy mb-4">
                      Project: <span className="text-teal font-semibold">{exp.project}</span>
                    </p>
                  )}
                  
                  {exp.responsibilities && (
                    <ul className="space-y-2 mb-4 text-left">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx} className="text-navy/80 text-sm flex items-start font-medium">
                          <span className="text-teal mr-2 mt-1 leading-none font-bold">•</span>
                          {resp}
                        </li>
                      ))}
                    </ul>
                  )}

                  {exp.learningAreas && (
                    <div className="mb-4 text-left">
                      <p className="text-sm font-bold text-navy mb-2">Key Areas:</p>
                      <ul className="space-y-1.5">
                        {exp.learningAreas.map((area, idx) => (
                          <li key={idx} className="text-navy/80 text-sm flex items-center font-medium">
                            <span className="w-1.5 h-1.5 bg-skyblue rounded-full mr-2.5"></span>
                            {area}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {exp.techStack && exp.techStack.length > 0 && (
                    <div className={`flex flex-wrap gap-2 mt-6 pt-4 border-t border-skyblue/30 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                      {exp.techStack.map((tech, idx) => (
                        <span key={idx} className="text-xs font-bold text-teal bg-teal/10 px-2.5 py-1 rounded-md">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
