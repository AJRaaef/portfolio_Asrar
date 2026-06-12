import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane, FaGithub, FaLinkedin, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'submitting', 'success', 'error'

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required.";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email address is invalid.";
    }
    if (!formData.subject.trim()) tempErrors.subject = "Subject is required.";
    if (!formData.message.trim()) {
      tempErrors.message = "Message is required.";
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = "Message must be at least 10 characters long.";
    }
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setStatus('submitting');
      
      // Simulate API call
      setTimeout(() => {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
        
        // Reset success message after 5 seconds
        setTimeout(() => setStatus(null), 5000);
      }, 1500);
    } else {
      setStatus('error');
      // Reset error notification after 3 seconds
      setTimeout(() => setStatus(null), 3000);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#030014]">
      {/* Background glowing blobs */}
      <div className="bg-blob w-[300px] h-[300px] bg-brand-purple top-10 right-[-100px] animate-pulse-slow"></div>
      <div className="bg-blob w-[250px] h-[250px] bg-brand-pink bottom-0 left-[-50px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-cyan/30 bg-brand-cyan/10 text-brand-cyan text-xs font-semibold tracking-wider mb-3"
          >
            <FaEnvelope size={12} />
            <span>GET IN TOUCH</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold font-display text-white"
          >
            Contact <span className="text-gradient-purple">Me</span>
          </motion.h2>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-[2px] w-20 bg-gradient-to-r from-brand-purple to-brand-cyan mx-auto mt-4 origin-left"
          ></motion.div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch text-left">
          
          {/* Contact Details Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col justify-between glass-panel p-8 md:p-10 rounded-2xl border border-white/5 bg-opacity-40"
          >
            <div>
              <h3 className="text-2xl font-bold text-white font-display mb-3">
                Let's Discuss a Project
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                I'm open to freelance opportunities, open source collaborations, and internship positions. Feel free to shoot me a message or reach out via my socials.
              </p>

              {/* Information Cards */}
              <div className="flex flex-col gap-6">
                
                {/* Email */}
                <div className="flex items-center gap-4 group">
                  <div className="p-3.5 rounded-xl bg-slate-900 border border-[#1f124d] text-brand-cyan group-hover:bg-brand-cyan/15 group-hover:text-white transition-all duration-300">
                    <FaEnvelope size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Email Me</h4>
                    <a href="mailto:mohamed.asrar@email.com" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                      Asrarsanu0328s@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-4 group">
                  <div className="p-3.5 rounded-xl bg-slate-900 border border-[#1f124d] text-brand-purple group-hover:bg-brand-purple/15 group-hover:text-white transition-all duration-300">
                    <FaPhoneAlt size={17} />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Call Me</h4>
                    <a href="tel:+94771234567" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                      +94 75 297 5632
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-4 group">
                  <div className="p-3.5 rounded-xl bg-slate-900 border border-[#1f124d] text-brand-pink group-hover:bg-brand-pink/15 group-hover:text-white transition-all duration-300">
                    <FaMapMarkerAlt size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">Location</h4>
                    <span className="text-sm font-medium text-slate-300">
                      kinniya, Sri Lanka
                    </span>
                  </div>
                </div>

              </div>
            </div>

            {/* Social Links Panel */}
            <div className="pt-8 border-t border-[#1f124d] mt-8">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4">Find me on</h4>
              <div className="flex gap-4">
                <a 
                  href="https://github.com/asrarDev-tech" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl bg-[#0a0526] border border-[#1f124d] text-slate-300 hover:text-white hover:border-brand-purple hover:scale-110 transform transition-all duration-300"
                >
                  <FaGithub size={20} />
                </a>
                <a 
                  href="https://www.linkedin.com/in/nizardeen-mohamed-asrar-771a6435b" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl bg-[#0a0526] border border-[#1f124d] text-slate-300 hover:text-white hover:border-brand-cyan hover:scale-110 transform transition-all duration-300"
                >
                  <FaLinkedin size={20} />
                </a>
              </div>
            </div>

          </motion.div>

          {/* Contact Form Column */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 glass-panel p-8 md:p-10 rounded-2xl border border-white/5 bg-opacity-40 flex flex-col"
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
              
              {/* Row: Name and Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-medium text-slate-300">Your Name</label>
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className={`px-4 py-3 rounded-xl bg-[#0a0526] border text-slate-200 placeholder-slate-600 text-sm focus:outline-none transition-all duration-300 ${
                      errors.name 
                        ? 'border-rose-500 focus:border-rose-500/50' 
                        : 'border-[#1f124d] focus:border-brand-purple/70 focus:shadow-[0_0_10px_rgba(139,92,246,0.2)]'
                    }`}
                  />
                  {errors.name && <span className="text-rose-500 text-xs font-medium flex items-center gap-1"><FaExclamationCircle size={10} /> {errors.name}</span>}
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium text-slate-300">Your Email</label>
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className={`px-4 py-3 rounded-xl bg-[#0a0526] border text-slate-200 placeholder-slate-600 text-sm focus:outline-none transition-all duration-300 ${
                      errors.email 
                        ? 'border-rose-500 focus:border-rose-500/50' 
                        : 'border-[#1f124d] focus:border-brand-purple/70 focus:shadow-[0_0_10px_rgba(139,92,246,0.2)]'
                    }`}
                  />
                  {errors.email && <span className="text-rose-500 text-xs font-medium flex items-center gap-1"><FaExclamationCircle size={10} /> {errors.email}</span>}
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-sm font-medium text-slate-300">Subject</label>
                <input 
                  type="text" 
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Inquiry about project design"
                  className={`px-4 py-3 rounded-xl bg-[#0a0526] border text-slate-200 placeholder-slate-600 text-sm focus:outline-none transition-all duration-300 ${
                    errors.subject 
                      ? 'border-rose-500 focus:border-rose-500/50' 
                      : 'border-[#1f124d] focus:border-brand-purple/70 focus:shadow-[0_0_10px_rgba(139,92,246,0.2)]'
                  }`}
                />
                {errors.subject && <span className="text-rose-500 text-xs font-medium flex items-center gap-1"><FaExclamationCircle size={10} /> {errors.subject}</span>}
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-300">Your Message</label>
                <textarea 
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Hey, I would like to build..."
                  className={`px-4 py-3 rounded-xl bg-[#0a0526] border text-slate-200 placeholder-slate-600 text-sm focus:outline-none transition-all duration-300 resize-none ${
                    errors.message 
                      ? 'border-rose-500 focus:border-rose-500/50' 
                      : 'border-[#1f124d] focus:border-brand-purple/70 focus:shadow-[0_0_10px_rgba(139,92,246,0.2)]'
                  }`}
                ></textarea>
                {errors.message && <span className="text-rose-500 text-xs font-medium flex items-center gap-1"><FaExclamationCircle size={10} /> {errors.message}</span>}
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                disabled={status === 'submitting'}
                className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-medium bg-gradient-to-r from-brand-purple to-brand-cyan text-white hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] disabled:opacity-50 disabled:cursor-not-allowed transform hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                {status === 'submitting' ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <FaPaperPlane size={14} />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {/* Form Submission Status Indicators */}
              <AnimatePresence>
                {status === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center gap-2 text-sm mt-4"
                  >
                    <FaCheckCircle size={16} />
                    <span>Your message has been sent successfully. I will get back to you shortly!</span>
                  </motion.div>
                )}

                {status === 'error' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-4 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-400 flex items-center gap-2 text-sm mt-4"
                  >
                    <FaExclamationCircle size={16} />
                    <span>Please fix the validation errors in the form before submitting.</span>
                  </motion.div>
                )}
              </AnimatePresence>

            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
