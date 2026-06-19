import React from 'react';
import { motion } from 'framer-motion';

const MinimalBackground = () => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-white">
      {/* Soft gradient backdrop */}
      <div className="absolute inset-0 bg-gradient-to-br from-beige/50 via-white to-skyblue/20"></div>
      
      {/* Abstract Geometric Elements */}
      <motion.div 
        className="absolute -top-32 -left-32 w-96 h-96 bg-skyblue/30 rounded-full blur-[100px]"
        animate={{
          x: [0, 30, 0],
          y: [0, 40, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute top-1/4 -right-20 w-80 h-80 bg-teal/10 rounded-full blur-[80px]"
        animate={{
          x: [0, -40, 0],
          y: [0, 20, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      <motion.div 
        className="absolute bottom-[-10%] left-1/3 w-[500px] h-[500px] bg-beige/80 rounded-full blur-[120px]"
        animate={{
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 4 }}
      />
    </div>
  );
};

export default MinimalBackground;
