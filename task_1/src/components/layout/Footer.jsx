import React from 'react';
import { personalInfo } from '../../data/content';

const Footer = () => {
  return (
    <footer className="py-12 border-t border-skyblue/40 bg-white/50 backdrop-blur-md relative z-10">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <p className="text-xl md:text-2xl font-light italic text-teal mb-6 font-serif">
          {personalInfo.footerQuote}
        </p>
        <div className="flex flex-col md:flex-row justify-center items-center space-y-2 md:space-y-0 md:space-x-4 text-navy/70 text-sm tracking-wider uppercase font-semibold">
          <span>{personalInfo.name}</span>
          <span className="hidden md:inline">•</span>
          <span>{personalInfo.title[0]}</span>
          <span className="hidden md:inline">•</span>
          <span>&copy; {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
