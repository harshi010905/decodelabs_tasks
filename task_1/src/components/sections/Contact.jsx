import React from 'react';
import { motion } from 'framer-motion';
import { GitBranch, Link, Mail, Send, Download } from 'lucide-react';
import { personalInfo } from '../../data/content';

const Contact = () => {
  return (
    <section className="py-24 relative" id="contact">
      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-navy">Get In Touch</h2>
          <div className="w-20 h-1.5 bg-teal rounded-full mx-auto"></div>
          <p className="mt-6 text-navy/70 max-w-2xl mx-auto text-lg font-medium">
            Interested in collaborating, hiring, or just chatting about technology? Drop a message below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          
          {/* Contact Information & Socials */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="glass-card bg-white p-8 border border-skyblue/30">
              <h3 className="text-2xl font-bold mb-6 text-navy">Connect</h3>
              
              <div className="space-y-6">
                <a href={`mailto:${personalInfo.email}`} className="flex items-center space-x-4 text-navy hover:text-teal transition-colors group">
                  <div className="w-12 h-12 rounded-xl bg-skyblue/20 flex items-center justify-center group-hover:bg-skyblue/40 transition-colors">
                    <Mail size={20} className="text-teal" />
                  </div>
                  <span className="font-semibold text-lg truncate">{personalInfo.email}</span>
                </a>
                
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-4 text-navy hover:text-teal transition-colors group">
                  <div className="w-12 h-12 rounded-xl bg-skyblue/20 flex items-center justify-center group-hover:bg-skyblue/40 transition-colors">
                    <Link size={20} className="text-teal" />
                  </div>
                  <span className="font-semibold text-lg">LinkedIn</span>
                </a>
                
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-4 text-navy hover:text-teal transition-colors group">
                  <div className="w-12 h-12 rounded-xl bg-skyblue/20 flex items-center justify-center group-hover:bg-skyblue/40 transition-colors">
                    <GitBranch size={20} className="text-teal" />
                  </div>
                  <span className="font-semibold text-lg">GitHub</span>
                </a>
              </div>

              <div className="mt-10">
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-primary w-full flex justify-center items-center">
                  <Download size={18} className="mr-2" />
                  Download Resume
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-3 glass-card bg-white p-8 md:p-10 border border-skyblue/30"
          >
            <h3 className="text-2xl font-bold mb-8 text-navy">Send a Message</h3>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-bold text-navy/80">Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full bg-beige/50 border border-skyblue/50 rounded-xl px-4 py-3 text-navy font-medium focus:outline-none focus:border-teal focus:bg-white transition-all"
                    placeholder=""
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-bold text-navy/80">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full bg-beige/50 border border-skyblue/50 rounded-xl px-4 py-3 text-navy font-medium focus:outline-none focus:border-teal focus:bg-white transition-all"
                    placeholder=""
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-bold text-navy/80">Message</label>
                <textarea 
                  id="message" 
                  rows="5"
                  className="w-full bg-beige/50 border border-skyblue/50 rounded-xl px-4 py-3 text-navy font-medium focus:outline-none focus:border-teal focus:bg-white transition-all resize-none"
                  placeholder="How can we collaborate?"
                ></textarea>
              </div>
              
              <button type="submit" className="btn-primary flex items-center justify-center w-full md:w-auto px-8">
                <Send size={18} className="mr-2" />
                Send Message
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
