import { motion } from 'framer-motion';
import { FaDownload, FaArrowRight, FaCode, FaServer, FaGraduationCap } from 'react-icons/fa';


export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const imageVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 1, ease: 'easeOut' },
    },
  };

  const handleContactClick = (e) => {
    e.preventDefault();
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const targetRect = contactSection.getBoundingClientRect().top;
      const targetPosition = targetRect - bodyRect;
      const offsetPosition = targetPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-[#030014]">
      {/* Background Animated Blobs */}
      <div className="bg-blob w-[400px] h-[400px] bg-brand-purple top-1/4 left-[-100px] animate-pulse-slow"></div>
      <div className="bg-blob w-[350px] h-[350px] bg-brand-cyan bottom-1/4 right-[-100px] animate-pulse-slow" style={{ animationDelay: '3s' }}></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 relative">
        
        {/* Intro text */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col justify-center text-left"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-purple/30 bg-brand-purple/10 text-brand-purple text-xs font-semibold tracking-wider mb-6 w-fit">
            <FaGraduationCap />
            <span>WELCOME TO MY PORTFOLIO</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl md:text-6xl font-bold font-display tracking-tight text-white mb-4">
            Hi, I'm <span className="text-gradient-purple">Mohamed Asrar</span>
          </motion.h1>

          <motion.h2 variants={itemVariants} className="text-2xl sm:text-3xl font-semibold text-slate-300 font-display mb-6">
            IT Undergraduate & <span className="text-gradient-cyan">Web Developer</span>
          </motion.h2>

          <motion.p variants={itemVariants} className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-xl mb-8">
            Passionate software engineer studying Information Technology. Specialize in crafting pixel-perfect, highly performance-driven web interfaces, combining clean UI architectures with solid backend logic.
          </motion.p>

          {/* Quick stats / tags */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mb-8">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0a0526] border border-[#1f124d] text-slate-300 text-xs">
              <FaCode className="text-brand-purple" />
              <span>React & Node.js</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#0a0526] border border-[#1f124d] text-slate-300 text-xs">
              <FaServer className="text-brand-cyan" />
              <span>PHP & MySQL</span>
            </div>
          </motion.div>

          {/* Action buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              onClick={handleContactClick}
              className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-medium bg-gradient-to-r from-brand-purple to-brand-cyan text-white hover:shadow-[0_0_20px_rgba(139,92,246,0.5)] transform hover:-translate-y-0.5 transition-all duration-300"
            >
              <span>Contact Me</span>
              <FaArrowRight size={14} />
            </a>
            <a
              href="/resume-placeholder.pdf"
              download="Mohamed_Asrar_Resume.pdf"
              className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-medium border border-brand-purple/40 text-slate-300 hover:text-white hover:bg-brand-purple/10 hover:border-brand-purple transform hover:-translate-y-0.5 transition-all duration-300"
            >
              <FaDownload size={14} />
              <span>Download CV</span>
            </a>
          </motion.div>
        </motion.div>

        {/* Profile Avatar Graphics */}
        <motion.div 
          variants={imageVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-5 flex justify-center items-center relative"
        >
          {/* Neon Ring Backgrounds */}
          <div className="absolute w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] rounded-full border border-dashed border-brand-purple/40 animate-[spin_40s_linear_infinite]"></div>
          <div className="absolute w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] rounded-full border border-brand-cyan/20 animate-[spin_60s_linear_infinite_reverse]"></div>
          
          {/* Image container with glassmorphic borders */}
          <div className="relative w-[240px] h-[240px] sm:w-[320px] sm:h-[320px] rounded-2xl overflow-hidden glass-panel p-2 shadow-2xl border border-brand-purple/30 group animate-float">
            <div className="w-full h-full rounded-xl overflow-hidden bg-slate-950 relative">
              <img 
                src="/assets/avatar.png" 
                alt="Mohamed Asrar Avatar" 
                className="w-full h-full object-cover transform scale-105 group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0526] via-transparent to-transparent opacity-40"></div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
