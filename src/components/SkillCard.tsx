import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { skillCategories } from "../data";
import { Cpu, BarChart2, Code, Layout, GraduationCap, Wrench } from "lucide-react";

const iconsMap: Record<string, any> = {
  "skills-ai": Cpu,
  "skills-data": BarChart2,
  "skills-prog": Code,
  "skills-web": Layout,
  "skills-learning": GraduationCap
};

export default function SkillCard() {
  const [activeTab, setActiveTab] = useState("all");

  const filteredCategories = activeTab === "all" 
    ? skillCategories 
    : skillCategories.filter((cat) => cat.id === activeTab);

  return (
    <div className="w-full">
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 justify-center mb-10 max-w-3xl mx-auto">
        <button
          onClick={() => setActiveTab("all")}
          className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all cursor-pointer ${
            activeTab === "all"
              ? "bg-primary text-white shadow-md shadow-blue-500/15"
              : "bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-100"
          }`}
        >
          All Domains
        </button>
        {skillCategories.map((cat) => {
          const Icon = iconsMap[cat.id] || Wrench;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                activeTab === cat.id
                  ? "bg-primary text-white shadow-md shadow-blue-500/15"
                  : "bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-100"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.title.split(" & ")[0]}</span>
            </button>
          );
        })}
      </div>

      {/* Grid of skill categories */}
      <motion.div 
        layout 
        className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto items-stretch"
      >
        <AnimatePresence mode="popLayout">
          {filteredCategories.map((category) => {
            const Icon = iconsMap[category.id] || Wrench;
            return (
              <motion.div
                layout
                key={category.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="glass-card rounded-2xl p-6 md:p-8 shadow-xs hover:shadow-md transition-all duration-300 border border-slate-100/80 hover:border-slate-200/80 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2.5 bg-blue-50 text-primary rounded-xl group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-semibold text-lg text-slate-800">
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1.5 bg-slate-50 text-slate-700 border border-slate-100 rounded-lg text-xs font-semibold hover:bg-blue-50/50 hover:text-primary hover:border-blue-100 transition-colors duration-200"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
