import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Github, 
  Linkedin, 
  Mail, 
  Menu, 
  X, 
  ArrowRight, 
  FileText, 
  Download, 
  GraduationCap, 
  Briefcase, 
  Sparkles, 
  Trophy, 
  CheckCircle2, 
  MapPin, 
  ArrowUpRight 
} from "lucide-react";

// Data & Components
import { educations, experiences, projects } from "./data";
import TypingText from "./components/TypingText";
import SkillCard from "./components/SkillCard";
import ProjectCard from "./components/ProjectCard";
import CertificationSection from "./components/CertificationSection";
import ContactForm from "./components/ContactForm";
import ResumeModal from "./components/ResumeModal";
import JinalProfile from "@/assets/my_new_photo.jpg";

export default function App() {
  // Navigation & UI States
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Monitor scroll for header style and scroll indicator
  useEffect(() => {
    const handleScroll = () => {
      // Scrolled state
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Scroll Progress Indicator
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }

      // Highlight Active Section on Scroll
      const sections = ["home", "about", "skills", "experience", "projects", "certifications", "contact"];
      const currentScroll = window.scrollY + window.innerHeight / 3;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (currentScroll >= top && currentScroll < top + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Simulate loader reveal
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setActiveSection(sectionId);
    }
  };

  return (
    <>
      {/* 1. Loader Screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
            className="fixed inset-0 bg-white z-[9999] flex flex-col items-center justify-center"
          >
            <div className="relative flex flex-col items-center">
              {/* Outer rotating ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 rounded-full border-3 border-slate-100 border-t-primary"
              />
              
              {/* Central text logo */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <span className="font-display font-extrabold text-base text-primary tracking-wider">JV</span>
              </motion.div>

              <motion.h2
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                className="font-display font-bold text-slate-800 text-sm tracking-widest uppercase mt-6"
              >
                Jinal Vala
              </motion.h2>
              <p className="font-mono text-[10px] text-slate-400 mt-1 animate-pulse">Initializing AI Portfolio...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Website View (rendered only after loaded or faded in) */}
      <div className="relative min-h-screen bg-white font-sans text-slate-800 antialiased selection:bg-primary/15 selection:text-primary">
        
        {/* 2. Scroll Progress Bar */}
        <div 
          className="fixed top-0 left-0 h-1 bg-gradient-to-r from-primary via-secondary to-accent z-50 transition-all duration-100" 
          style={{ width: `${scrollProgress}%` }}
        />

        {/* 3. Floating Ambient Background Blobs matching the Typography Theme */}
        <div className="absolute top-[-5%] left-[-5%] w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[120px] opacity-50 animate-float pointer-events-none" />
        <div className="absolute top-[40%] right-[-5%] w-[550px] h-[550px] bg-sky-100/40 rounded-full blur-[120px] opacity-50 animate-float-delayed pointer-events-none" />
        <div className="absolute bottom-[-5%] left-[10%] w-[450px] h-[450px] bg-indigo-100/30 rounded-full blur-[100px] opacity-40 pointer-events-none" />
        <div className="fixed inset-0 grid-bg opacity-30 pointer-events-none" />
        <div className="fixed inset-0 dots-bg opacity-10 pointer-events-none z-0" />

        {/* Cute Minimalist AI Robot Mascot floating in the background (subtle premium navy blue outline) */}
        <motion.div
          animate={{
            y: [0, -15, 0],
            rotate: [0, 3, -3, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[6%] top-[12%] w-32 h-32 md:w-40 md:h-40 lg:w-48 lg:h-48 text-primary/15 opacity-[0.22] pointer-events-none select-none z-0 hidden sm:block"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-current stroke-[1.25]" strokeLinecap="round" strokeLinejoin="round">
            {/* Cute Antenna */}
            <path d="M50,22 L50,12" />
            <circle cx="50" cy="9" r="2" className="fill-accent/40 animate-pulse" />
            {/* Head with rounded corners */}
            <rect x="28" y="22" width="44" height="34" rx="14" />
            {/* Cute Glowing LED Face Screen */}
            <rect x="34" y="28" width="32" height="22" rx="8" className="stroke-accent/30" />
            {/* Glowing animated round eyes */}
            <circle cx="44" cy="38" r="2" className="fill-accent" />
            <circle cx="56" cy="38" r="2" className="fill-accent" />
            {/* Cute blushing cheeks */}
            <circle cx="38" cy="44" r="1.2" className="fill-pink-400/25 stroke-none" />
            <circle cx="62" cy="44" r="1.2" className="fill-pink-400/25 stroke-none" />
            {/* Cute little mouth line */}
            <path d="M47,44 Q50,47 53,44" />
            {/* Neck link */}
            <path d="M46,56 L54,56" />
            <path d="M50,56 L50,60" />
            {/* Body */}
            <rect x="33" y="60" width="34" height="28" rx="8" />
            {/* Blinking power sign on body */}
            <circle cx="50" cy="74" r="2.5" className="stroke-accent/40 fill-accent/10" />
            {/* Left Hand waving */}
            <path d="M33,68 C27,66 24,58 25,55" />
            <circle cx="25" cy="53" r="1.2" />
            {/* Right Hand resting */}
            <path d="M67,68 C73,70 76,74 74,78" />
            <circle cx="74" cy="80" r="1.2" />
            {/* Short legs/stand */}
            <path d="M42,88 C42,91 40,93 43,93" />
            <path d="M58,88 C58,91 60,93 57,93" />
          </svg>
        </motion.div>

        {/* 4. Sticky Header */}
        <header 
          className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
            scrolled ? "glass-nav py-4" : "bg-transparent py-6"
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
            {/* Logo */}
            <button
              onClick={() => handleNavClick("home")}
              className="font-display font-bold text-2xl text-primary tracking-tight flex items-center gap-2 group cursor-pointer"
            >
              <span className="p-1.5 bg-primary/10 text-primary rounded-lg group-hover:bg-primary group-hover:text-white transition-all font-bold duration-300">JV</span>
              <span className="text-primary text-xl font-bold group-hover:text-secondary transition-colors tracking-tight">Jinal Vala</span>
            </button>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-8">
              {["home", "about", "skills", "experience", "projects", "certifications", "contact"].map((sec) => (
                <button
                  key={sec}
                  onClick={() => handleNavClick(sec)}
                  className={`text-sm tracking-tight font-semibold transition-all cursor-pointer ${
                    activeSection === sec 
                      ? "text-primary border-b-2 border-primary pb-0.5" 
                      : "text-slate-500 hover:text-primary"
                  }`}
                >
                  {sec === "about" ? "Education" : sec.charAt(0).toUpperCase() + sec.slice(1)}
                </button>
              ))}
            </nav>

            {/* CTA: Download Resume */}
            <div className="hidden lg:block">
              <button
                onClick={() => setResumeOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-[#6D28D9] text-white rounded-full text-xs font-semibold shadow-lg hover:shadow-xl transition-all transform hover:scale-[1.03] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Resume</span>
              </button>
            </div>

            {/* Mobile Hamburg Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-700 hover:text-primary rounded-xl transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden bg-white/95 border-b border-slate-100 absolute top-full left-0 w-full overflow-hidden shadow-lg"
              >
                <div className="px-6 py-5 flex flex-col gap-4">
                  {["home", "about", "skills", "experience", "projects", "certifications", "contact"].map((sec) => (
                    <button
                      key={sec}
                      onClick={() => handleNavClick(sec)}
                      className={`text-left text-sm uppercase tracking-wider font-semibold py-2 ${
                        activeSection === sec ? "text-primary border-l-4 border-primary pl-3" : "text-slate-600 pl-3"
                      }`}
                    >
                      {sec === "about" ? "education" : sec}
                    </button>
                  ))}
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setResumeOpen(true);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold mt-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Resume</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        {/* 5. HERO SECTION */}
        <section 
          id="home" 
          className="pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden relative flex flex-col items-center justify-center"
        >
          <div className="max-w-7xl mx-auto px-6 w-full flex flex-col lg:flex-row gap-12 lg:gap-8 items-center justify-between">
            
            {/* Hero Left Content */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left z-10"
            >
              {/* Introduction Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 text-primary text-xs font-semibold rounded-full mb-6 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-primary animate-spin" style={{ animationDuration: '3s' }} />
                <span>Available for Internships & AI Roles</span>
              </div>

              {/* Headings */}
              <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-slate-900 leading-[0.95] mb-6 tracking-tight">
                Hi, I'm <span className="text-primary">Jinal Vala</span>
              </h1>

              {/* Typing text container */}
              <div className="min-h-[44px] mb-6 flex items-center">
                <TypingText 
                  texts={[
                    "AI Enthusiast", 
                    "Data Analytics Professional", 
                    "Generative AI Learner", 
                    "Frontend Developer"
                  ]} 
                />
              </div>

              {/* Subheading prompt */}
              <p className="font-display font-semibold text-slate-400 text-xs md:text-sm uppercase tracking-wider mb-6">
                AI Enthusiast • Data Analytics • Generative AI Learner
              </p>

              {/* Summary paragraphs */}
              <p className="font-sans text-sm md:text-base text-slate-600 leading-relaxed max-w-lg mb-8 font-medium">
                BCA Graduate with 9+ CGPA across all sem. Passionate about building AI-powered solutions and intelligent automation. Currently integrating AI with Data Analytics to uncover meaningful insights and automate business workflows.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 w-full mb-8">
                <button
                  onClick={() => handleNavClick("projects")}
                  className="px-8 py-4 bg-primary hover:bg-secondary text-white font-bold text-xs md:text-sm rounded-2xl hover:scale-[1.02] transition-transform shadow-lg shadow-primary/10 inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>View Projects</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleNavClick("contact")}
                  className="px-8 py-4 bg-white hover:bg-slate-50 text-primary font-bold text-xs md:text-sm rounded-2xl border border-slate-200 transition-colors inline-flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <span>Contact Me</span>
                </button>
                <button
                  onClick={() => setResumeOpen(true)}
                  className="px-6 py-4 bg-slate-50 hover:bg-slate-100 text-primary font-bold text-xs md:text-sm rounded-2xl border border-slate-200/50 transition-colors inline-flex items-center gap-2 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  <span>Resume</span>
                </button>
              </div>

              {/* Social Icons */}
              <div className="flex items-center gap-4 border-t border-slate-100 pt-6 w-full justify-center lg:justify-start">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">Connect with me:</span>
                <div className="flex items-center gap-3">
                  <a
                    href="https://www.linkedin.com/in/jinal-vala/"
                    target="_blank"
                    referrerPolicy="no-referrer"
                    rel="noopener noreferrer"
                    className="p-2 bg-slate-50 hover:bg-blue-50 text-slate-600 hover:text-primary rounded-xl border border-slate-100 hover:border-blue-100 transition-all cursor-pointer"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href="https://github.com/Jinal0205"
                    target="_blank"
                    referrerPolicy="no-referrer"
                    rel="noopener noreferrer"
                    className="p-2 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 rounded-xl border border-slate-100 hover:border-slate-300 transition-all cursor-pointer"
                    title="GitHub"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href="mailto:valajinal18@gmail.com"
                    className="p-2 bg-slate-50 hover:bg-rose-50 text-slate-600 hover:text-rose-500 rounded-xl border border-slate-100 hover:border-rose-100 transition-all cursor-pointer"
                    title="Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>

            </motion.div>

            {/* Hero Right Avatar (Gorgeously rendered Abstract Interactive AI Avatar) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="w-full lg:w-1/2 flex items-center justify-center z-10 py-6 lg:py-0"
            >
              <div className="relative w-76 h-76 md:w-96 md:h-96 lg:w-[420px] lg:h-[420px] flex items-center justify-center">
                
                {/* 1. Pulsing Backdrop Glow (AI Energy Sphere) */}
                <motion.div
                  animate={{ 
                    scale: [1, 1.08, 1],
                    opacity: [0.5, 0.8, 0.5],
                    rotate: 360
                  }}
                  transition={{ 
                    duration: 12, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                  className="absolute -inset-10 bg-gradient-to-tr from-primary/30 via-accent/20 to-secondary/35 rounded-full blur-3xl pointer-events-none"
                />

                {/* 2. Fast breathing ring behind picture */}
                <motion.div
                  animate={{ 
                    scale: [1.02, 1.15, 1.02],
                    opacity: [0.3, 0.6, 0.3]
                  }}
                  transition={{ 
                    duration: 6, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                  className="absolute -inset-6 bg-gradient-to-tr from-accent/25 via-primary/10 to-secondary/20 rounded-full blur-xl pointer-events-none"
                />

                {/* Orbiting Ring 1 (Dashed Outer Core) */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-8 rounded-full border-2 border-dashed border-primary/25 pointer-events-none"
                />

                {/* Orbiting Ring 2 (Inner Solid Track) */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className="absolute -inset-4 rounded-full border border-accent/30 pointer-events-none"
                />

                {/* Orbiting Ring 3 (Concentric Spark Track) */}
                <motion.div
                  animate={{ rotate: 180 }}
                  transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute inset-0 rounded-full border border-dashed border-secondary/20 pointer-events-none"
                />

                {/* Rotating Glowing Particles / AI Nodes */}
                <motion.div 
                  animate={{ y: [0, -12, 0], scale: [1, 1.1, 1] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-4 left-1/4 w-9 h-9 rounded-full bg-gradient-to-br from-primary to-secondary text-white flex items-center justify-center text-[10px] font-bold shadow-lg shadow-primary/30 z-20 border border-white/20"
                >
                  AI
                </motion.div>

                <motion.div 
                  animate={{ y: [0, 10, 0], scale: [1, 1.08, 1] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-2 right-10 w-10 h-10 rounded-full bg-gradient-to-br from-accent to-secondary text-white flex items-center justify-center text-[10px] font-bold shadow-lg shadow-accent/35 z-20 border border-white/20"
                >
                  DATA
                </motion.div>
                {/* Main Visual Frame (Rendering Jinal's profile image with a premium circular frame) */}
                <div className="absolute inset-5 bg-white border-2 border-slate-100 shadow-2xl rounded-full p-2.5 overflow-hidden flex items-center justify-center group hover:border-primary transition-all duration-300 z-10">
                  <div className="w-full h-full rounded-full overflow-hidden relative">
                    <img 
                      src={JinalProfile}
                      alt="Jinal Vala Profile"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    
                    {/* Hover text overlay */}
                    <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center text-white">
                      <span className="font-display font-bold text-sm tracking-wide">JINAL VALA</span>
                      <span className="text-[10px] font-mono font-bold text-slate-300 mt-0.5">FUTURE AI ENGINEER</span>
                    </div>
                  </div>
                </div>

                {/* Outer floating visual bubble */}
                <div className="absolute bottom-4 left-4 px-3.5 py-1.5 bg-white border border-slate-100 rounded-xl shadow-md flex items-center gap-2 font-mono text-[10px] text-slate-700 z-20">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-semibold">9+ CGPA across all sem</span>
                </div>

              </div>
            </motion.div>

          </div>

        </section>

        {/* SECTION DIVIDER */}
        <div className="w-full h-px bg-linear-to-r from-transparent via-slate-100 to-transparent" />

        {/* 6. ABOUT ME SECTION */}
        <section id="about" className="py-20 bg-slate-50/40 relative">
          <div className="max-w-7xl mx-auto px-6">
            
            {/* Title block */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-mono font-bold tracking-wider text-primary uppercase">01 / Education</span>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-950 mt-2 tracking-tight">My Education</h2>
              <div className="w-16 h-1 bg-primary rounded-full mx-auto mt-4" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
              
              {/* Left Column: Education Timeline */}
              <div className="lg:col-span-8 bg-white border border-slate-100 p-8 rounded-[32px] shadow-xs flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-900 tracking-tight flex items-center gap-2 mb-6">
                    <GraduationCap className="w-5 h-5 text-primary" />
                    <span>Education Timeline</span>
                  </h3>

                  <div className="relative border-l-2 border-primary/20 pl-6 ml-2 space-y-8">
                    {educations.map((edu, idx) => (
                      <div key={edu.id} className="relative">
                        {/* Timeline dot */}
                        <span className={`absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 bg-white transition-all ${
                          edu.highlight ? "border-primary scale-110" : "border-slate-300"
                        }`} />

                        <div className="space-y-1">
                          <span className="font-mono text-[10px] font-semibold text-slate-400 bg-slate-100 px-2.5 py-1 rounded">
                            {edu.period}
                          </span>
                          
                          <h4 className="font-display font-bold text-base md:text-lg text-slate-900 pt-1.5 tracking-tight">
                            {edu.degree}
                          </h4>

                          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                            <span className="text-primary">{edu.institution}</span>
                            {edu.grade && (
                              <>
                                <span>•</span>
                                <span className="text-emerald-600 font-mono font-semibold">{edu.grade}</span>
                              </>
                            )}
                          </div>

                          <p className="text-xs md:text-sm font-sans text-slate-500 font-medium leading-relaxed mt-2">
                            {edu.details}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Miniature Animated Skills Orbit Ring */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center p-8 bg-white border border-slate-100 rounded-[32px] shadow-xs relative overflow-hidden min-h-[360px]">
                {/* Visual subtle grid background within card */}
                <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-30 pointer-events-none" />
                
                <span className="text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase mb-6 relative z-10">
                  Academic Tech Matrix
                </span>

                {/* Ring Animation Area */}
                <div className="relative w-48 h-48 md:w-56 md:h-56 flex items-center justify-center">
                  
                  {/* Outer Concentric Glow ring */}
                  <motion.div
                    animate={{ scale: [0.95, 1.05, 0.95], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -inset-4 bg-gradient-to-tr from-primary/10 via-accent/5 to-secondary/15 rounded-full blur-2xl pointer-events-none"
                  />

                  {/* Orbiting Ring 1 (Dashed) */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 rounded-full border-2 border-dashed border-primary/20 pointer-events-none"
                  />

                  {/* Orbiting Ring 2 (Solid line) */}
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-4 rounded-full border border-dashed border-accent/20 pointer-events-none"
                  />

                  {/* Orbiting Ring 3 (Inner thin) */}
                  <motion.div
                    animate={{ rotate: 180 }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-8 rounded-full border border-secondary/10 pointer-events-none"
                  />

                  {/* Glowing Core with GraduationCap */}
                  <div className="absolute w-16 h-16 rounded-full bg-gradient-to-br from-primary via-[#1E3A8A] to-[#3B82F6] flex items-center justify-center shadow-xl border-2 border-white z-10">
                    <GraduationCap className="w-7 h-7 text-white animate-bounce" />
                  </div>

                  {/* Labeled nodes floating or orbiting inside the ring structure */}
                  {/* 1. DATA (Indigo/Blue glow) */}
                  <motion.div 
                    animate={{ y: [0, -6, 0], scale: [1, 1.08, 1] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-3 left-1/4 px-2.5 py-1 bg-white border border-slate-100/80 rounded-lg shadow-md flex items-center gap-1 font-mono text-[9px] text-primary font-bold z-20"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse" />
                    <span>DATA</span>
                  </motion.div>

                  {/* 2. AI (Purple/Violet) */}
                  <motion.div 
                    animate={{ y: [0, 6, 0], scale: [1, 1.05, 1] }}
                    transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/3 -right-6 px-2.5 py-1 bg-white border border-slate-100/80 rounded-lg shadow-md flex items-center gap-1 font-mono text-[9px] text-[#2B6CB0] font-bold z-20"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#3182CE] animate-pulse" />
                    <span>AI</span>
                  </motion.div>

                  {/* 3. GEN AI (Pink/Fuchsia) */}
                  <motion.div 
                    animate={{ x: [0, -5, 0], y: [0, 5, 0] }}
                    transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -bottom-3 right-1/4 px-2.5 py-1 bg-white border border-slate-100/80 rounded-lg shadow-md flex items-center gap-1 font-mono text-[9px] text-pink-600 font-bold z-20"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-pink-500 animate-pulse" />
                    <span>GEN AI</span>
                  </motion.div>

                  {/* 4. PYTHON (Teal/Emerald) */}
                  <motion.div 
                    animate={{ y: [0, -5, 0], scale: [1, 1.1, 1] }}
                    transition={{ duration: 3.9, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/2 -left-8 px-2.5 py-1 bg-white border border-slate-100/80 rounded-lg shadow-md flex items-center gap-1 font-mono text-[9px] text-emerald-600 font-bold z-20"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>PYTHON</span>
                  </motion.div>

                  {/* 5. SQL (Orange/Amber) */}
                  <motion.div 
                    animate={{ x: [0, 4, 0], y: [0, -4, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-4 right-1 px-2.5 py-1 bg-white border border-slate-100/80 rounded-lg shadow-md flex items-center gap-1 font-mono text-[9px] text-amber-600 font-bold z-20"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
                    <span>SQL</span>
                  </motion.div>

                </div>

                <div className="mt-8 text-center max-w-[200px] relative z-10">
                  <p className="text-[11px] font-sans text-slate-500 font-medium leading-relaxed">
                    Connecting academic foundations to cutting-edge tech integration.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* SECTION DIVIDER */}
        <div className="w-full h-px bg-linear-to-r from-transparent via-slate-100 to-transparent" />

        {/* 7. SKILLS SECTION */}
        <section id="skills" className="py-20 relative">
          <div className="max-w-7xl mx-auto px-6">
            
            {/* Title */}
            <div className="text-center max-w-3xl mx-auto mb-16 relative">
              {/* Cute Floating Sticker Robot */}
              <motion.div
                animate={{
                  y: [0, -8, 0],
                  rotate: [0, 4, -4, 0]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute -top-12 right-2 md:right-10 lg:right-16 w-16 h-16 md:w-20 md:h-20 select-none pointer-events-none hidden sm:block bg-white/90 backdrop-blur-xs border border-slate-100 rounded-2xl shadow-sm p-2 z-10"
              >
                <div className="w-full h-full relative flex items-center justify-center">
                  <span className="absolute -top-1 -right-1 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <svg viewBox="0 0 100 100" className="w-full h-full fill-none stroke-primary stroke-[2]" strokeLinecap="round" strokeLinejoin="round">
                    {/* Head */}
                    <rect x="25" y="25" width="50" height="38" rx="12" className="stroke-primary fill-blue-50/20" />
                    {/* Screen */}
                    <rect x="32" y="32" width="36" height="24" rx="8" className="stroke-accent/40 fill-slate-900/5" />
                    {/* Eyes */}
                    <circle cx="43" cy="44" r="2" className="fill-accent stroke-none animate-bounce" />
                    <circle cx="57" cy="44" r="2" className="fill-accent stroke-none animate-bounce" />
                    {/* Blush */}
                    <circle cx="36" cy="50" r="1.5" className="fill-pink-400 stroke-none" />
                    <circle cx="64" cy="50" r="1.5" className="fill-pink-400 stroke-none" />
                    {/* Mouth */}
                    <path d="M47,50 Q50,53 53,50" className="stroke-primary stroke-[1.5]" />
                    {/* Antenna */}
                    <path d="M50,25 L50,13" />
                    <circle cx="50" cy="10" r="2.5" className="fill-accent stroke-none animate-pulse" />
                    {/* Hands */}
                    <path d="M25,44 Q17,42 18,36" className="stroke-primary" />
                    <path d="M75,44 Q83,46 82,52" className="stroke-primary" />
                    {/* Legs */}
                    <path d="M38,63 L38,71" />
                    <path d="M62,63 L62,71" />
                  </svg>
                </div>
              </motion.div>

              <span className="text-xs font-mono font-bold tracking-wider text-primary uppercase">02 / Capabilities</span>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-950 mt-2 tracking-tight">Technical Skills & Tooling</h2>
              <div className="w-16 h-1 bg-primary rounded-full mx-auto mt-4" />
              <p className="text-xs md:text-sm text-slate-500 font-medium mt-4 leading-relaxed max-w-lg mx-auto">
                Discover my expertise across artificial intelligence orchestration, data analytical pipelines, frontend design, and modern tooling systems.
              </p>
            </div>

            <SkillCard />

          </div>
        </section>

        {/* SECTION DIVIDER */}
        <div className="w-full h-px bg-linear-to-r from-transparent via-slate-100 to-transparent" />

        {/* 8. EXPERIENCE SECTION */}
        <section id="experience" className="py-20 bg-slate-50/40 relative">
          <div className="max-w-7xl mx-auto px-6">
            
            {/* Title */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-mono font-bold tracking-wider text-primary uppercase">03 / Experience</span>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-950 mt-2 tracking-tight">Work History</h2>
              <div className="w-16 h-1 bg-primary rounded-full mx-auto mt-4" />
            </div>

            <div className="max-w-4xl mx-auto">
              {experiences.map((exp) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-[32px] p-6 md:p-10 shadow-sm border border-slate-100 hover:shadow-md transition-all relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-2 h-full bg-primary" />

                  {/* Header Row */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-primary text-xs font-semibold rounded-full mb-2">
                        <Briefcase className="w-3.5 h-3.5" />
                        <span>Internship</span>
                      </div>
                      <h3 className="font-display font-bold text-lg md:text-xl text-slate-900 tracking-tight">
                        {exp.role}
                      </h3>
                      <h4 className="font-display font-bold text-sm text-slate-500 mt-0.5">
                        {exp.company}
                      </h4>
                    </div>

                    <div className="text-left md:text-right">
                      <span className="font-mono text-xs font-semibold text-primary bg-blue-50 border border-blue-100/50 px-3 py-1 rounded-md">
                        {exp.period}
                      </span>
                      <p className="text-xs font-sans text-slate-400 mt-1.5 flex items-center gap-1 md:justify-end font-medium">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>Corporate Office Environment</span>
                      </p>
                    </div>
                  </div>

                  {/* Responsibilities list */}
                  <h5 className="font-display font-semibold text-xs text-slate-400 uppercase tracking-wider mb-3">Key Contributions:</h5>
                  <ul className="space-y-3">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start gap-3 text-xs md:text-sm text-slate-600 font-sans font-medium">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{resp}</span>
                      </li>
                    ))}
                  </ul>

                </motion.div>
              ))}
            </div>

          </div>
        </section>

        {/* SECTION DIVIDER */}
        <div className="w-full h-px bg-linear-to-r from-transparent via-slate-100 to-transparent" />

        {/* 9. PROJECTS SECTION */}
        <section id="projects" className="py-20 relative">
          <div className="max-w-7xl mx-auto px-6">
            
            {/* Title */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-mono font-bold tracking-wider text-primary uppercase">04 / Portfolio</span>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-950 mt-2 tracking-tight">Projects</h2>
              <div className="w-16 h-1 bg-primary rounded-full mx-auto mt-4" />
            </div>

            {/* Render featured and grid-based projects */}
            <div className="space-y-12 max-w-6xl mx-auto">
              
              {/* Featured: MogalKrupa */}
              {projects.filter(p => p.isFeatured).map(p => (
                <ProjectCard key={p.id} project={p} />
              ))}

              {/* Grid: Other projects (AI-powered restaurant agent) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                {projects.filter(p => !p.isFeatured).map(p => (
                  <ProjectCard key={p.id} project={p} />
                ))}
                
                {/* Visual design placeholder card for Future AI projects */}
                <div className="border border-dashed border-slate-200 hover:border-primary/50 bg-slate-50/20 rounded-2xl p-8 flex flex-col justify-center items-center text-center min-h-[300px] transition-colors group">
                  <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary/5 group-hover:text-primary transition-colors mb-4">
                    <Sparkles className="w-5 h-5 animate-pulse" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-700">Next AI Agent in Progress</h3>
                  <p className="text-xs text-slate-400 mt-2 max-w-xs mx-auto">
                    Currently designing an automated invoice parsing and classification RAG pipeline using Google Gemini OCR and SQL schema models.
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold text-primary">
                    <span>Stay Tuned</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>

              </div>

            </div>

          </div>
        </section>

        {/* SECTION DIVIDER */}
        <div className="w-full h-px bg-linear-to-r from-transparent via-slate-100 to-transparent" />

        {/* 10. CERTIFICATIONS & ACHIEVEMENTS */}
        <section id="certifications" className="py-20 bg-slate-50/40 relative">
          <div className="max-w-7xl mx-auto px-6">
            
            {/* Title */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-mono font-bold tracking-wider text-primary uppercase">05 / Accolades</span>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-950 mt-2 tracking-tight">Certifications & Achievements</h2>
              <div className="w-16 h-1 bg-primary rounded-full mx-auto mt-4" />
            </div>

            <CertificationSection />

          </div>
        </section>

        {/* SECTION DIVIDER */}
        <div className="w-full h-px bg-linear-to-r from-transparent via-slate-100 to-transparent" />

        {/* 11. CONTACT SECTION */}
        <section id="contact" className="py-20 relative">
          <div className="max-w-7xl mx-auto px-6">
            
            {/* Title */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-mono font-bold tracking-wider text-primary uppercase">06 / Connect</span>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-slate-950 mt-2 tracking-tight">Let's Build Something Together</h2>
              <div className="w-16 h-1 bg-primary rounded-full mx-auto mt-4" />
              
              <p className="text-xs md:text-sm text-slate-500 font-medium mt-4 leading-relaxed max-w-lg mx-auto">
                I am actively seeking internship opportunities, entry-level positions, and collaborations in AI development, prompt engineering, data analysis, and intelligent system automation.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 max-w-6xl mx-auto items-stretch">
              
              {/* Left col: Description and links */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <h3 className="font-display font-bold text-xl text-slate-900 tracking-tight mb-4">
                    Reach Out directly
                  </h3>
                  
                  <p className="text-xs md:text-sm text-slate-500 font-medium leading-relaxed mb-8">
                    Whether you are an employer, tech enthusiast, fellow student, or just interested in discussing emerging systems in artificial intelligence or analytics, feel free to send a message. I'd love to chat!
                  </p>

                  {/* Direct details card */}
                  <div className="space-y-4">
                    <div className="glass-card rounded-2xl p-4 flex items-center gap-4 border border-slate-100 hover:border-slate-200 transition-colors">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-primary flex items-center justify-center shrink-0">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">Primary Email</span>
                        <a href="mailto:valajinal18@gmail.com" className="text-xs md:text-sm font-semibold text-slate-800 hover:text-primary transition-colors">
                          valajinal18@gmail.com
                        </a>
                      </div>
                    </div>
                    
                    <div className="glass-card rounded-2xl p-4 flex items-center gap-4 border border-slate-100 hover:border-slate-200 transition-colors">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-700 flex items-center justify-center shrink-0">
                        <Linkedin className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">Professional Network</span>
                        <a href="https://www.linkedin.com/in/jinal-vala/" target="_blank" rel="noreferrer" className="text-xs md:text-sm font-semibold text-slate-800 hover:text-primary transition-colors">
                          linkedin.com/in/jinal-vala/
                        </a>
                      </div>
                    </div>

                    <div className="glass-card rounded-2xl p-4 flex items-center gap-4 border border-slate-100 hover:border-slate-200 transition-colors">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-700 flex items-center justify-center shrink-0">
                        <Github className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">Source Hub</span>
                        <a href="https://github.com/Jinal0205" target="_blank" rel="noreferrer" className="text-xs md:text-sm font-semibold text-slate-800 hover:text-primary transition-colors">
                          github.com/Jinal0205
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Additional brand layout block */}
                <div className="mt-8 pt-6 border-t border-slate-100 hidden lg:block">
                  <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-widest">Gujarat, India</span>
                  <p className="text-xs text-slate-400 mt-1">Open to both hybrid/on-site positions in India and global remote roles.</p>
                </div>
              </div>

              {/* Right col: Form */}
              <div className="lg:col-span-7">
                <ContactForm />
              </div>

            </div>

          </div>
        </section>

        {/* 12. FOOTER */}
        <footer className="border-t border-slate-100 bg-slate-50/50 py-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-slate-100">
              
              {/* Brand summary */}
              <div>
                <span className="font-display font-bold text-2xl text-primary tracking-tight block">Jinal Vala</span>
                <p className="text-xs md:text-sm text-slate-500 mt-1 max-w-sm font-sans font-semibold">
                  AI Enthusiast • Data Analytics Professional • Generative AI Learner
                </p>
              </div>

              {/* Social icons */}
              <div className="flex items-center gap-3">
                <a
                  href="https://www.linkedin.com/in/jinal-vala/"
                  target="_blank"
                  referrerPolicy="no-referrer"
                  rel="noopener noreferrer"
                  className="p-2 bg-white hover:bg-blue-50 text-slate-500 hover:text-primary rounded-full border border-slate-200 transition-colors cursor-pointer"
                  title="LinkedIn"
                >
                  <Linkedin className="w-4.5 h-4.5" />
                </a>
                <a
                  href="https://github.com/Jinal0205"
                  target="_blank"
                  referrerPolicy="no-referrer"
                  rel="noopener noreferrer"
                  className="p-2 bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-800 rounded-full border border-slate-200 transition-colors cursor-pointer"
                  title="GitHub"
                >
                  <Github className="w-4.5 h-4.5" />
                </a>
                <a
                  href="mailto:valajinal18@gmail.com"
                  className="p-2 bg-white hover:bg-rose-50 text-slate-500 hover:text-rose-500 rounded-full border border-slate-200 transition-colors cursor-pointer"
                  title="Email"
                >
                  <Mail className="w-4.5 h-4.5" />
                </a>
              </div>

            </div>

            {/* Copyright block */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-8 text-xs font-mono text-slate-400">
              <span>© 2026 Jinal Vala. All Rights Reserved.</span>
            </div>

          </div>
        </footer>

        {/* 13. RESUME INTERACTIVE DIALOG MODAL */}
        <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

      </div>
    </>
  );
}
