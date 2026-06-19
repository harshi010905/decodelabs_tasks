import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../../data/content';
import { ArrowRight, Download, Mail } from 'lucide-react';
import profilePic from '../../assets/me.jpeg';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden" id="hero">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-white border border-skyblue/50 rounded-full px-5 py-2 mb-6 shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-teal animate-pulse"></span>
              <span className="text-sm font-semibold tracking-wider text-navy uppercase">
                {personalInfo.title[0]}
              </span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              <span className="block text-navy">Hi, I'm</span>
              <span className="block text-gradient mt-2">{personalInfo.name.split(' ')[0]}</span>
            </h1>
            
            <p className="text-2xl font-medium text-navy mb-4 leading-snug">
              {personalInfo.heroHeadline}
            </p>
            
            <p className="text-navy/70 text-lg mb-10 max-w-xl leading-relaxed">
              {personalInfo.heroSubheading}
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="btn-primary flex items-center group">
                View Projects
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-secondary flex items-center group">
                <Download size={18} className="mr-2 text-teal" />
                Resume
              </a>
              <a href="#contact" className="btn-secondary border-transparent bg-skyblue/30 flex items-center hover:bg-skyblue/50">
                <Mail size={18} className="mr-2 text-navy" />
                Contact Me
              </a>
            </div>
          </motion.div>

          {/* Profile Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="hidden lg:flex justify-center items-center relative"
          >
            <div className="relative w-[380px] h-[480px]">
              {/* Decorative background shapes */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-4 -right-4 w-full h-full bg-skyblue rounded-3xl opacity-50"
              ></motion.div>
              
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-4 -left-4 w-full h-full bg-teal/20 rounded-3xl backdrop-blur-sm"
              ></motion.div>

              <div className="absolute inset-0 bg-white rounded-2xl shadow-xl overflow-hidden border-8 border-white z-10">
                <img 
                  src={profilePic} 
                  alt="Harshitha Pasupureddy" 
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = "https://placehold.co/400x500/F5EFEB/2F4156?text=Profile+Photo";
                  }}
                />
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
