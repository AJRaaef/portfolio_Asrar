import { motion } from 'framer-motion';
import { FaGraduationCap, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';

export default function Education() {
  const educationData = [
  
    {
      degree: "Diploma in IT",
      institution: "NDT University of Morottuwa",
      period: "2025 - 2027",
      location: "Colombo, Sri Lanka",
      gpa: "Grade: --",
      description: "Comprehensive study covering core computer science concepts, Java programming, web technologies (HTML, CSS, JS, PHP), and relational database design using MySQL."
    },
    {
      degree: "G.C.E. Advanced Level (A/L)",
      institution: "T/Kinniya central college",
      period: "2016 - 2019",
      location: "Kinniya, Sri Lanka",
      gpa: "Physical Science Stream",
      description: "Completed secondary education specializing in Physics, Combined Mathematics, and Chemistry."
    }
  ];

  return (
    <section id="education" className="py-24 relative overflow-hidden bg-[#030014]">
      {/* Background glowing blob */}
      <div className="bg-blob w-[300px] h-[300px] bg-brand-pink top-10 left-[-50px] animate-pulse-slow"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-pink/30 bg-brand-pink/10 text-brand-pink text-xs font-semibold tracking-wider mb-3"
          >
            <FaGraduationCap size={12} />
            <span>MY JOURNEY</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold font-display text-white"
          >
            Academic <span className="text-gradient-purple">Timeline</span>
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[2px] w-20 bg-gradient-to-r from-brand-purple to-brand-cyan mx-auto mt-4 origin-left"
          ></motion.div>
        </div>

        {/* Timeline Container */}
        <div className="relative text-left border-l border-brand-purple/30 ml-4 md:ml-32 pl-8 md:pl-12 py-2 flex flex-col gap-12">
          
          {educationData.map((item, index) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: index * 0.2 }}
              className="relative group"
            >
              
              {/* Timeline Indicator Node */}
              <div className="absolute -left-[45px] md:-left-[61px] top-1.5 bg-[#030014] p-1.5 rounded-full border-2 border-brand-purple z-10 transition-colors duration-300 group-hover:border-brand-cyan">
                <div className="w-3.5 h-3.5 bg-brand-purple rounded-full group-hover:bg-brand-cyan transition-colors duration-300"></div>
              </div>

              {/* Year Label - Desktop only (placed on left side of timeline) */}
              <div className="hidden md:block absolute right-[100%] mr-12 top-2 text-right whitespace-nowrap">
                <span className="text-sm font-semibold text-brand-purple flex items-center gap-2 justify-end">
                  <FaCalendarAlt size={12} />
                  <span>{item.period}</span>
                </span>
                <span className="text-xs text-slate-400 block mt-1">{item.location}</span>
              </div>

              {/* Card Body */}
              <div className="glass-panel p-6 md:p-8 rounded-2xl border border-white/5 transition-all duration-300 hover:border-brand-purple/30 hover:bg-[#0a0526]/60">
                
                {/* Year Label - Mobile only (placed inside card) */}
                <div className="flex flex-col gap-1 md:hidden mb-3">
                  <span className="text-xs font-semibold text-brand-purple flex items-center gap-1.5">
                    <FaCalendarAlt size={11} />
                    <span>{item.period}</span>
                  </span>
                  <span className="text-xs text-slate-400">{item.location}</span>
                </div>

                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-4">
                  <div>
                    <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-brand-cyan transition-colors duration-300 font-display">
                      {item.degree}
                    </h3>
                    <p className="text-brand-purple text-sm font-semibold font-display mt-0.5">
                      {item.institution}
                    </p>
                  </div>
                  {item.gpa && (
                    <span className="bg-[#1f124d]/60 border border-brand-purple/30 text-slate-300 text-xs px-2.5 py-1 rounded-md w-fit font-medium">
                      {item.gpa}
                    </span>
                  )}
                </div>

                <p className="text-slate-400 text-sm leading-relaxed">
                  {item.description}
                </p>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
