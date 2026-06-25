import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Project } from "../types";
import { ExternalLink, Github, Sparkles, CheckCircle2 } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  key?: string;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [showFlowInfo, setShowFlowInfo] = useState(false);
  const IconComponent = project.isFeatured ? Sparkles : CheckCircle2;

  if (project.isFeatured) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="w-full relative group"
      >
        {/* Glow Background Effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-[#7C3AED] to-[#EC4899] rounded-[32px] blur-md opacity-20 group-hover:opacity-35 transition-all duration-500" />
        
        <div className="relative bg-white rounded-[32px] p-6 md:p-10 shadow-sm border border-slate-100/80 hover:shadow-xl hover:border-slate-200 transition-all duration-300 flex flex-col lg:flex-row gap-8 lg:gap-12 overflow-hidden">
          
          {/* Decorative floating shapes inside featured card */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

          {/* Visual Showcase (Mockup Card Representation) */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center bg-slate-50 border border-slate-100 rounded-2xl p-6 relative min-h-[220px] md:min-h-[280px]">
            <div className="absolute top-4 left-4 flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            
            {/* Visual preview layout */}
            <div className="mt-4 flex flex-col items-center justify-center h-full text-center py-4">
              <span className="text-xs font-mono text-primary font-bold mb-2 uppercase tracking-wide">GUJARATI KATHIYAWADI CUISINE</span>
              <h4 className="font-display font-bold text-xl md:text-2xl text-slate-950 tracking-tight">MogalKrupa Restaurant</h4>
              <p className="text-xs text-slate-500 font-medium mt-2 max-w-sm">Authentic Tastes • AI-Assisted Design • 100% Client-Side Fluidity</p>
              
              <div className="mt-6 flex flex-wrap gap-2 justify-center max-w-sm">
                <span className="px-2.5 py-1 bg-white text-[10px] text-slate-600 rounded-md font-semibold border border-slate-100 shadow-2xs">Fully Responsive</span>
                <span className="px-2.5 py-1 bg-white text-[10px] text-slate-600 rounded-md font-semibold border border-slate-100 shadow-2xs">Attractive Food Showcase</span>
                <span className="px-2.5 py-1 bg-white text-[10px] text-slate-600 rounded-md font-semibold border border-slate-100 shadow-2xs">Modern UI/UX</span>
              </div>
            </div>
          </div>

          {/* Content side */}
          <div className="w-full lg:w-1/2 flex flex-col justify-between z-10">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-primary text-xs font-semibold rounded-full mb-4">
                <IconComponent className="w-3.5 h-3.5 animate-pulse" />
                <span>Featured Project</span>
              </div>

              <h3 className="font-display font-bold text-xl md:text-2xl text-slate-900 mb-4 tracking-tight group-hover:text-primary transition-colors">
                {project.title}
              </h3>

              <p className="text-sm md:text-base font-sans text-slate-600 leading-relaxed mb-6 font-medium">
                {project.description}
              </p>

              {project.features && project.features.length > 0 && (
                <>
                  <h4 className="font-display font-semibold text-xs text-slate-400 uppercase tracking-wider mb-3">Key Solutions Implemented:</h4>
                  <ul className="space-y-2 mb-6">
                    {project.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs md:text-sm text-slate-600 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <div>
              {/* Tech stack pills */}
              <div className="flex flex-wrap gap-1.5 mb-6">
                {project.techStack.map((tech, i) => (
                  <span key={i} className="px-2.5 py-1 bg-slate-50 text-slate-700 font-mono text-[11px] font-semibold rounded-md border border-slate-100/60">
                    {tech}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-[#6D28D9] text-white text-xs md:text-sm font-bold rounded-2xl shadow-xs hover:shadow-lg transition-all duration-300 transform cursor-pointer"
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs md:text-sm font-bold rounded-2xl border border-slate-200 transition-all duration-300 cursor-pointer"
                  >
                    <Github className="w-4 h-4" />
                    <span>View GitHub</span>
                  </a>
                )}
              </div>
            </div>

          </div>

        </div>
      </motion.div>
    );
  }

  // Standard Grid Project representation (AI Restaurant customer support agent)
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className="group relative"
    >
      <div className="glass-card rounded-[32px] p-6 md:p-8 shadow-xs border border-slate-100 hover:shadow-xl hover:border-slate-200 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden">
        
        {/* Dynamic mini graphic representation of RAG/workflow */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-bl-full pointer-events-none" />

        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-pink-50 text-accent text-xs font-semibold rounded-full mb-4">
            <IconComponent className="w-3.5 h-3.5" />
            <span>AI Automation</span>
          </div>

          <h3 className="font-display font-bold text-lg text-slate-900 mb-3 tracking-tight group-hover:text-primary transition-colors">
            {project.title}
          </h3>

          <p className="text-xs md:text-sm text-slate-500 leading-relaxed mb-6 font-medium">
            {project.description}
          </p>

          {project.features && project.features.length > 0 && (
            <>
              <h4 className="font-display font-semibold text-[10px] text-slate-400 uppercase tracking-wider mb-3">Core Agent Capabilities:</h4>
              <ul className="space-y-2 mb-6">
                {project.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-slate-600 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <div>
          {/* Tech pills */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.techStack.map((tech, i) => (
              <span key={i} className="px-2.5 py-0.5 bg-slate-50 text-slate-600 font-mono text-[10px] font-semibold rounded border border-slate-100/60">
                {tech}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex gap-2.5 pt-2 border-t border-slate-100">
            <a
              href="https://github.com/Jinal0205"
              target="_blank"
              referrerPolicy="no-referrer"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold rounded-xl border border-slate-200 transition-colors cursor-pointer"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub Code</span>
            </a>
            <button
              onClick={() => setShowFlowInfo(true)}
              className="flex-1 py-2 bg-primary/5 hover:bg-primary/10 text-primary text-xs font-bold rounded-xl transition-colors cursor-pointer"
            >
              Learn Flow
            </button>
          </div>
        </div>

        {/* Learn Flow Animated Information Sheet Overlay */}
        <AnimatePresence>
          {showFlowInfo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-blue-950/95 backdrop-blur-xs flex flex-col justify-between p-6 z-30"
            >
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-5 h-5 text-accent animate-pulse" />
                  <h4 className="font-display font-semibold text-sm text-white uppercase tracking-wider">AI Workflow Details</h4>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                  This agent is powered by automated n8n backend workflows and Google Gemini APIs. It performs intelligent real-time customer intent analysis, executes conversational query routing, and processes semantic searches using vector storage systems to provide high-context support.
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <p className="text-[10px] font-mono text-blue-300 font-semibold">Active Backend Integration Platform</p>
                <button
                  onClick={() => setShowFlowInfo(false)}
                  className="w-full py-2 bg-white hover:bg-slate-50 text-primary font-bold text-xs rounded-xl transition-colors cursor-pointer"
                >
                  Close Info
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  );
}
