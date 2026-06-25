import { motion } from "motion/react";
import { certifications, achievements } from "../data";
import { Award, CheckCircle2, Trophy, ArrowUpRight } from "lucide-react";

export default function CertificationSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto items-stretch">
      
      {/* Left side: Certifications (8 columns on large screen) */}
      <div className="lg:col-span-7 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-6">
            <Award className="w-5 h-5 text-primary" />
            <h3 className="font-display font-semibold text-lg text-slate-900 tracking-tight">
              Professional Credentials
            </h3>
          </div>

          <div className="space-y-3">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="glass-card hover:border-blue-200 hover:shadow-xs group rounded-2xl p-4.5 flex items-center justify-between border border-slate-100/60 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-slate-900 text-sm md:text-base group-hover:text-primary transition-colors tracking-tight">
                      {cert.name}
                    </h4>
                    <p className="text-xs text-slate-400 font-sans font-medium">{cert.issuer}</p>
                  </div>
                </div>
                <div className="text-slate-300 group-hover:text-primary transition-colors pr-2">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Right side: Achievements (5 columns on large screen) */}
      <div className="lg:col-span-5 flex flex-col justify-start">
        <div className="flex items-center gap-2 mb-6">
          <Trophy className="w-5 h-5 text-accent" />
          <h3 className="font-display font-semibold text-lg text-slate-900 tracking-tight">
            Key Achievements
          </h3>
        </div>

        {achievements.map((ach, index) => (
          <motion.div
            key={ach.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative overflow-hidden group rounded-[32px] h-full flex flex-col justify-between"
          >
            {/* Ambient background decoration */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-[32px] blur-md opacity-10 group-hover:opacity-20 transition-all duration-500" />
            
            <div className="relative h-full bg-white border border-slate-100 p-6 md:p-8 rounded-[32px] flex flex-col justify-between shadow-xs hover:shadow-md transition-all duration-300">
              
              <div>
                {/* Visual Icon Header */}
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-100 to-amber-200 text-amber-800 flex items-center justify-center text-2xl shadow-inner mb-6 group-hover:scale-110 transition-transform duration-300">
                  {ach.icon}
                </div>

                <h4 className="font-display font-semibold text-lg text-slate-950 mb-3 group-hover:text-primary transition-colors tracking-tight">
                  {ach.title}
                </h4>

                <p className="text-sm text-slate-500 leading-relaxed font-sans font-medium mb-4">
                  {ach.description}
                </p>
              </div>

              {/* Extra visual indicators */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-mono text-slate-400 font-bold">
                <span>Award Date: 2026 Academic Cycle</span>
                <span className="text-primary font-bold">Top Performer</span>
              </div>

            </div>
          </motion.div>
        ))}
      </div>

    </div>
  );
}
