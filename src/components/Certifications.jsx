import { motion } from 'framer-motion';
import { FaCertificate, FaMedal, FaExternalLinkAlt } from 'react-icons/fa';

export default function Certifications() {
  const certificationsData = [
    {
      title: "Front End Development Libraries",
      issuer: "freeCodeCamp",
      date: "Issued Dec 2025",
      credentialId: "FCC-FED-9382",
      credentialUrl: "https://freecodecamp.org",
      icon: <FaMedal className="text-amber-400 text-3xl" />
    },
    {
      title: "JavaScript Algorithms & Data Structures",
      issuer: "freeCodeCamp",
      date: "Issued Aug 2025",
      credentialId: "FCC-JSD-1029",
      credentialUrl: "https://freecodecamp.org",
      icon: <FaCertificate className="text-cyan-400 text-3xl" />
    },
    {
      title: "Database Design and Programming with SQL",
      issuer: "Oracle Academy",
      date: "Issued Mar 2025",
      credentialId: "ORACLE-SQL-7788",
      credentialUrl: "https://oracle.com",
      icon: <FaMedal className="text-rose-400 text-3xl" />
    },
    {
      title: "Version Control with Git and GitHub",
      issuer: "Coursera (Meta)",
      date: "Issued Nov 2024",
      credentialId: "COURSERA-META-4421",
      credentialUrl: "https://coursera.org",
      icon: <FaCertificate className="text-emerald-400 text-3xl" />
    }
  ];

  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-[#030014]">
      {/* Background glowing blob */}
      <div className="bg-blob w-[350px] h-[350px] bg-brand-cyan bottom-1/4 left-1/4 animate-pulse-slow"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-purple/30 bg-brand-purple/10 text-brand-purple text-xs font-semibold tracking-wider mb-3"
          >
            <FaCertificate size={12} />
            <span>MY ACHIEVEMENTS</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold font-display text-white"
          >
            Certifications & <span className="text-gradient-cyan">Badges</span>
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[2px] w-20 bg-gradient-to-r from-brand-purple to-brand-cyan mx-auto mt-4 origin-left"
          ></motion.div>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {certificationsData.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel glass-panel-hover p-6 rounded-2xl border border-white/5 flex flex-col justify-between h-full relative group overflow-hidden"
            >
              {/* Blur accent */}
              <div className="absolute -top-12 -right-12 w-24 h-24 bg-white/3 rounded-full filter blur-xl group-hover:bg-brand-purple/5 transition-all"></div>
              
              <div>
                {/* Icon wrapper */}
                <div className="p-3 w-fit rounded-xl bg-slate-900 border border-[#1f124d] mb-5">
                  {cert.icon}
                </div>

                <h3 className="text-lg font-bold text-white font-display mb-1.5 leading-snug group-hover:text-brand-cyan transition-colors">
                  {cert.title}
                </h3>
                <p className="text-brand-purple text-xs font-semibold mb-3 tracking-wide uppercase">
                  {cert.issuer}
                </p>
                <div className="flex flex-col gap-1 text-slate-400 text-xs mb-6">
                  <span>{cert.date}</span>
                  <span>ID: {cert.credentialId}</span>
                </div>
              </div>

              {/* Verify Link */}
              <a 
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-xs font-semibold text-slate-300 hover:text-white border-t border-[#1f124d] pt-4 mt-auto transition-colors group-hover:border-brand-purple/30"
              >
                <span>Verify Credential</span>
                <FaExternalLinkAlt className="text-brand-purple group-hover:text-brand-cyan group-hover:translate-x-0.5 transition-all" size={11} />
              </a>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
