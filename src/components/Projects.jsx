import { motion } from 'framer-motion';
import { FaLaptopCode, FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

export default function Projects() {
  const projects = [
    {
      title: "Restaurant Reservation & Pre-Order System",
      category: "Web Application",
      img: "/assets/project-restaurant.png",
      desc: "A premium restaurant reservation system allowing customers to reserve tables and pre-order food to minimize waiting times. Features a responsive menu, interactive floor layout, and reservation calendar.",
      tags: ["React.js", "Tailwind CSS", "PHP", "MySQL", "Chart.js"],
      github: "https://github.com",
      demo: "https://demo.com"
    },
    {
      title: "DogExpert Android Application",
      category: "Mobile Application",
      img: "/assets/project-dog.png",
      desc: "A specialized canine tracking and training companion mobile application. Displays location-based statistics, customized training progress cards, nutritional guidelines, and veterinarian locators.",
      tags: ["Java", "Android SDK", "Firebase", "Google Maps API"],
      github: "https://github.com",
      demo: "https://demo.com"
    },
    {
      title: "Employee Management System",
      category: "Management Portal",
      img: "/assets/project-employee.png",
      desc: "A centralized dashboard for managing employee logs, attendance, task assignments, and payroll tracking. Built with focus on simple HR operations, reporting analytics, and responsive admin view.",
      tags: ["React.js", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
      github: "https://github.com",
      demo: "https://demo.com"
    },
    {
      title: "Battery Serial Tracking System",
      category: "IoT Inventory System",
      img: "/assets/project-battery.png",
      desc: "An asset tracking software for monitoring serial numbers, shipment history, and real-time charging telemetry data. Integrates with QR scanning devices for efficient warehouse auditing.",
      tags: ["React.js", "Tailwind CSS", "Java Core", "MySQL", "QR Decoder API"],
      github: "https://github.com",
      demo: "https://demo.com"
    }
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#030014]">
      {/* Background glowing blob */}
      <div className="bg-blob w-[400px] h-[400px] bg-brand-purple bottom-10 right-0 animate-pulse-slow"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-purple/30 bg-brand-purple/10 text-brand-purple text-xs font-semibold tracking-wider mb-3"
          >
            <FaLaptopCode size={12} />
            <span>MY WORK</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold font-display text-white"
          >
            Sample <span className="text-gradient-cyan">Projects</span>
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[2px] w-20 bg-gradient-to-r from-brand-purple to-brand-cyan mx-auto mt-4 origin-left"
          ></motion.div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="glass-panel rounded-2xl overflow-hidden border border-white/5 flex flex-col h-full group"
            >
              
              {/* Image Container with Hover Zoom */}
              <div className="relative overflow-hidden aspect-video bg-slate-950 border-b border-[#1f124d]">
                <img 
                  src={project.img} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
                />
                {/* Visual Cover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0526] via-transparent to-transparent opacity-60"></div>
                
                {/* Category Badge */}
                <span className="absolute top-4 left-4 bg-brand-purple/20 backdrop-blur-md border border-brand-purple/40 text-brand-purple text-xs font-semibold px-2.5 py-1 rounded-md">
                  {project.category}
                </span>
              </div>

              {/* Project Info */}
              <div className="p-6 md:p-8 flex flex-col flex-grow gap-4">
                <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-brand-cyan transition-colors duration-300 font-display">
                  {project.title}
                </h3>
                
                <p className="text-slate-400 text-sm leading-relaxed flex-grow">
                  {project.desc}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map(tag => (
                    <span 
                      key={tag} 
                      className="bg-[#0a0526] border border-[#1f124d] text-slate-300 text-xs px-2.5 py-1 rounded-md font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA Buttons */}
                <div className="flex items-center gap-4 pt-4 border-t border-[#1f124d] mt-2">
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-slate-300 hover:text-white transition-all text-sm py-2 px-4 bg-slate-900 border border-[#1f124d] rounded-lg hover:border-brand-purple"
                  >
                    <FaGithub size={16} />
                    <span>Repository</span>
                  </a>
                  <a 
                    href={project.demo} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-white transition-all text-sm py-2 px-4 bg-gradient-to-r from-brand-purple to-brand-cyan rounded-lg hover:shadow-[0_0_15px_rgba(139,92,246,0.4)]"
                  >
                    <FaExternalLinkAlt size={14} />
                    <span>Live Demo</span>
                  </a>
                </div>

              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
