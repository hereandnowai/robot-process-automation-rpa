
import React from 'react';
import Icon from './Icon';

const socialMediaLinks = {
  blog: "https://hereandnowai.com/blog",
  linkedin: "https://www.linkedin.com/company/hereandnowai/",
  instagram: "https://instagram.com/hereandnow_ai",
  github: "https://github.com/hereandnowai",
  x: "https://x.com/hereandnow_ai",
  youtube: "https://youtube.com/@hereandnow_ai"
};

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-gray-400 mt-auto p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="text-center md:text-left">
            <p className="font-semibold text-gray-300">HERE AND NOW AI</p>
            <p className="text-sm italic">"designed with passion for innovation"</p>
          </div>
          <div className="flex items-center space-x-6">
            <a href={socialMediaLinks.blog} target="_blank" rel="noopener noreferrer" aria-label="Blog" className="hover:text-brand-primary transition-colors"><Icon name="blog" className="w-6 h-6" /></a>
            <a href={socialMediaLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-brand-primary transition-colors"><Icon name="linkedin" className="w-6 h-6" /></a>
            <a href={socialMediaLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-brand-primary transition-colors"><Icon name="instagram" className="w-6 h-6" /></a>
            <a href={socialMediaLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-brand-primary transition-colors"><Icon name="github" className="w-6 h-6" /></a>
            <a href={socialMediaLinks.x} target="_blank" rel="noopener noreferrer" aria-label="X" className="hover:text-brand-primary transition-colors"><Icon name="x" className="w-6 h-6" /></a>
            <a href={socialMediaLinks.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="hover:text-brand-primary transition-colors"><Icon name="youtube" className="w-6 h-6" /></a>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-6 pt-4 text-center text-xs space-y-1">
          <p>&copy; {currentYear} HERE AND NOW AI. All Rights Reserved.</p>
          <p>Developed by Sivakumar Pandian [AI Products Engineering Team]</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
