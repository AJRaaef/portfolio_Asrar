import { motion } from 'framer-motion';
import { FaLaptopCode, FaCode, FaServer, FaTools, FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaPhp, FaJava, FaGitAlt, FaGithub, FaDatabase } from 'react-icons/fa';
import { SiTailwindcss, SiMysql } from 'react-icons/si';

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <FaCode className="text-brand-purple" />,
      skills: [
        { name: "React.js", level: 85, icon: <FaReact className="text-cyan-400" /> },
        { name: "JavaScript", level: 80, icon: <FaJsSquare className="text-yellow-400" /> },
        { name: "HTML & CSS", level: 90, icon: <FaHtml5 className="text-orange-500" /> },
        { name: "Tailwind CSS", level: 85, icon: <SiTailwindcss className="text-teal-400" /> },
      ]
    },
    {
      title: "Backend & Databases",
      icon: <FaServer className="text-brand-cyan" />,
      skills: [
        { name: "PHP", level: 75, icon: <FaPhp className="text-indigo-400" /> },
        { name: "MySQL", level: 80, icon: <SiMysql className="text-blue-500" /> },
        { name: "Java Core", level: 70, icon: <FaJava className="text-red-500" /> },
      ]
    },
    {
      title: "Tools & Version Control",
      icon: <FaTools className="text-brand-pink" />,
      skills: [
        { name: "Git", level: 85, icon: <FaGitAlt className="text-orange-600" /> },
        { name: "GitHub", level: 85, icon: <FaGithub className="text-white" /> },
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-[#030014]">
      {/* Background blobs */}
      <div className="bg-blob w-[300px] h-[300px] bg-brand-cyan top-1/3 right-[5%] animate-pulse-slow"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan text-xs font-semibold tracking-wider mb-3"
          >
            <FaLaptopCode size={12} />
            <span>MY ARMORY</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold font-display text-white"
          >
            Technical <span className="text-gradient-purple">Skills</span>
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[2px] w-20 bg-gradient-to-r from-brand-purple to-brand-cyan mx-auto mt-4 origin-left"
          ></motion.div>
        </div>

        {/* Skills Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: catIdx * 0.15 }}
              className="glass-panel p-8 rounded-2xl border border-white/5 flex flex-col gap-6"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 border-b border-[#1f124d] pb-4">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-[#1f124d] text-xl">
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold font-display text-white">{category.title}</h3>
              </div>

              {/* Skills Bars */}
              <div className="flex flex-col gap-6">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="flex flex-col gap-2 text-left">
                    <div className="flex justify-between items-center text-sm font-medium">
                      <div className="flex items-center gap-2 text-slate-300">
                        <span className="text-base">{skill.icon}</span>
                        <span>{skill.name}</span>
                      </div>
                      <span className="text-slate-400">{skill.level}%</span>
                    </div>

                    {/* Progress Bar Container */}
                    <div className="h-2 w-full bg-[#0a0526] border border-[#1f124d] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan"
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}
