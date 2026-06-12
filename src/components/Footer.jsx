import { FaGithub, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-[#1f124d] bg-[#02000f] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10 text-left">
        
        {/* Left Side: Brand & Copyright */}
        <div className="flex flex-col gap-2 text-center md:text-left">
          <h3 className="text-xl font-bold font-display text-white tracking-wider flex items-center justify-center md:justify-start gap-1">
            <span>&lt;</span>
            Asrar<span className="text-brand-cyan">.Dev</span>
            <span>/&gt;</span>
          </h3>
          <p className="text-xs text-slate-500">
            &copy; {currentYear} Mohamed Asrar. All rights reserved. Designed for university assessment submission.
          </p>
        </div>

        {/* Right Side: Social Media Icons */}
        <div className="flex items-center gap-4">
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="p-2.5 rounded-lg bg-[#0a0526] border border-[#1f124d] text-slate-400 hover:text-white hover:border-brand-purple transition-all duration-300 hover:scale-105 transform"
          >
            <FaGithub size={18} />
          </a>
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="p-2.5 rounded-lg bg-[#0a0526] border border-[#1f124d] text-slate-400 hover:text-white hover:border-brand-cyan transition-all duration-300 hover:scale-105 transform"
          >
            <FaLinkedin size={18} />
          </a>
        </div>

      </div>
    </footer>
  );
}
