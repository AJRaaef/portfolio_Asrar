import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaGithub, FaLinkedin } from 'react-icons/fa';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  // Handle scrolling styles and Scrollspy (HCI System Status Feedback)
  useEffect(() => {
    const handleScroll = () => {
      // Background blur switch
      setScrolled(window.scrollY > 20);

      // Simple, highly responsive Scrollspy
      const sections = navLinks.map(link => document.querySelector(link.href));
      const scrollPosition = window.scrollY + 200; // Offset for triggers

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].name.toLowerCase());
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const offset = 80; // height of the fixed navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const targetRect = target.getBoundingClientRect().top;
      const targetPosition = targetRect - bodyRect;
      const offsetPosition = targetPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'glass-panel py-4 shadow-lg bg-[#030014]/80' 
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a 
          href="#home" 
          onClick={(e) => handleClick(e, '#home')}
          className="text-2xl font-bold font-display text-white tracking-wider flex items-center gap-2 group"
        >
          <span className="text-brand-purple group-hover:text-brand-cyan transition-colors duration-300">&lt;</span>
          Asrar<span className="text-brand-cyan group-hover:text-brand-purple transition-colors duration-300">.Dev</span>
          <span className="text-brand-purple group-hover:text-brand-cyan transition-colors duration-300">/&gt;</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  className={`text-sm font-medium transition-colors duration-300 relative py-2 px-1 hover:text-white ${
                    activeSection === link.name.toLowerCase()
                      ? 'text-white nav-link-active'
                      : 'text-slate-400'
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Social Profiles & Divider */}
          <div className="h-5 w-[1px] bg-slate-700"></div>
          <div className="flex items-center gap-4">
            <a 
              href="https://github.com/asrarDev-tech" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="text-slate-400 hover:text-white transition-colors duration-300 text-lg hover:scale-110 transform"
            >
              <FaGithub />
            </a>
            <a 
              href="https://www.linkedin.com/in/nizardeen-mohamed-asrar-771a6435b" 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="text-slate-400 hover:text-white transition-colors duration-300 text-lg hover:scale-110 transform"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Navigation Menu"
          className="lg:hidden text-white hover:text-brand-purple transition-colors duration-300 focus:outline-none"
        >
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden w-full bg-[#05021e]/95 border-b border-[#1f124d] absolute top-full left-0 overflow-hidden shadow-2xl backdrop-blur-xl"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              <ul className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={(e) => handleClick(e, link.href)}
                      className={`text-lg font-medium block py-2 px-3 rounded-lg transition-all ${
                        activeSection === link.name.toLowerCase()
                          ? 'bg-[#1f124d]/60 text-white border-l-4 border-brand-purple'
                          : 'text-slate-300 hover:bg-[#0a0526]/50 hover:text-white'
                      }`}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="h-[1px] bg-[#1f124d]"></div>

              {/* Mobile Social Links */}
              <div className="flex justify-center gap-6">
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-300 hover:text-white transition-all text-sm py-2 px-4 bg-[#0a0526] border border-[#1f124d] rounded-lg"
                >
                  <FaGithub size={18} />
                  <span>GitHub</span>
                </a>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-slate-300 hover:text-white transition-all text-sm py-2 px-4 bg-[#0a0526] border border-[#1f124d] rounded-lg"
                >
                  <FaLinkedin size={18} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
