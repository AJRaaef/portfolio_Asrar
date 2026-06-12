import { motion } from 'framer-motion';
import { FaUser, FaBookReader, FaRocket, FaBrain, FaRegCompass } from 'react-icons/fa';

export default function About() {
  const cards = [
    {
      icon: <FaBookReader className="text-brand-purple text-2xl" />,
      title: "Academic Focus",
      desc: "Information Technology undergraduate specialized in Software Engineering methodologies, software architectures, and clean UI design."
    },
    {
      icon: <FaBrain className="text-brand-cyan className=text-2xl" />,
      title: "Strengths",
      desc: "Strong problem solving capabilities, analytical thinking, algorithm design, fast self-learning, and strong communication skills."
    },
    {
      icon: <FaRegCompass className="text-brand-pink text-2xl" />,
      title: "Interests",
      desc: "Enthusiastic about web application development, Cloud platforms, UX design principles, database modeling, and mobile apps."
    }
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-[#030014]">
      {/* Background Blobs */}
      <div className="bg-blob w-[300px] h-[300px] bg-brand-pink bottom-0 left-[10%] animate-pulse-slow"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-pink/30 bg-brand-pink/10 text-brand-pink text-xs font-semibold tracking-wider mb-3"
          >
            <FaUser size={12} />
            <span>DISCOVER ME</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold font-display text-white"
          >
            About <span className="text-gradient-cyan">Me</span>
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[2px] w-20 bg-gradient-to-r from-brand-purple to-brand-cyan mx-auto mt-4 origin-left"
          ></motion.div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Objective Statement Panel */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col gap-6 text-left"
          >
            <h3 className="text-2xl font-bold font-display text-white">
              Who I Am & My Career Objective
            </h3>
            <p className="text-slate-400 leading-relaxed">
              I am a dedicated IT undergraduate student, constantly seeking to refine my development skills and keep up with emerging industry technologies. My goal is to build web apps that not only work flawlessly under the hood but are also beautiful and simple to use.
            </p>
            <p className="text-slate-400 leading-relaxed">
              My core objective is to leverage my academic knowledge in web systems, software architectures, and database programming in a professional tech environment. I thrive on collaborating in diverse teams to build software that positively impacts people's lives.
            </p>
            
            {/* Quick Fact box */}
            <div className="p-5 rounded-xl border border-brand-purple/20 bg-brand-purple/5 flex gap-4 items-start mt-4">
              <FaRocket className="text-brand-purple text-2xl mt-1 flex-shrink-0" />
              <div>
                <h4 className="text-white font-semibold mb-1">Continuous Progress</h4>
                <p className="text-xs text-slate-400">Aiming to build robust technical foundations by coupling academic assignments with industrial tools.</p>
              </div>
            </div>
          </motion.div>

          {/* Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 text-left w-full">
            {cards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col gap-4 border border-white/5 relative overflow-hidden ${
                  index === 2 ? 'md:col-span-2' : ''
                }`}
              >
                {/* Visual glow element inside the card */}
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-white/5 rounded-full filter blur-xl"></div>
                
                <div className="p-3 w-fit rounded-xl bg-slate-900 border border-[#1f124d]">
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold font-display text-white">{card.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{card.desc}</p>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
