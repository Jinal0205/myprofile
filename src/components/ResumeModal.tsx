import { motion, AnimatePresence } from "motion/react";
import { X, Printer, FileText, Check, ArrowDownToLine, Star } from "lucide-react";
import { useState } from "react";
import { educations, experiences, certifications, achievements } from "../data";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("valajinal18@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Jinal Vala - Resume</title>
          <style>
            body {
              font-family: 'Helvetica Neue', Arial, sans-serif;
              color: #0F172A;
              line-height: 1.5;
              padding: 40px;
              max-width: 800px;
              margin: 0 auto;
            }
            .header {
              border-bottom: 2px solid #7C3AED;
              padding-bottom: 20px;
              margin-bottom: 25px;
            }
            .name {
              font-size: 32px;
              font-weight: bold;
              color: #0F172A;
              margin: 0;
            }
            .subtitle {
              font-size: 16px;
              color: #7C3AED;
              font-weight: 600;
              margin: 5px 0 15px 0;
            }
            .contact-info {
              font-size: 13px;
              color: #475569;
              display: flex;
              flex-wrap: wrap;
              gap: 15px;
            }
            .section-title {
              font-size: 18px;
              font-weight: bold;
              color: #0F172A;
              border-bottom: 1px solid #E2E8F0;
              padding-bottom: 6px;
              margin-top: 25px;
              margin-bottom: 12px;
              text-transform: uppercase;
              letter-spacing: 0.5px;
            }
            .item {
              margin-bottom: 15px;
            }
            .item-header {
              display: flex;
              justify-content: space-between;
              font-weight: bold;
              font-size: 14px;
            }
            .item-sub {
              display: flex;
              justify-content: space-between;
              font-style: italic;
              color: #475569;
              font-size: 13px;
              margin-bottom: 5px;
            }
            ul {
              margin: 5px 0;
              padding-left: 20px;
              font-size: 13px;
              color: #334155;
            }
            li {
              margin-bottom: 3px;
            }
            .badge-container {
              display: flex;
              flex-wrap: wrap;
              gap: 6px;
              margin-top: 8px;
            }
            .badge {
              background-color: #F1F5F9;
              color: #334155;
              padding: 3px 8px;
              font-size: 11px;
              border-radius: 4px;
              font-family: monospace;
            }
            @media print {
              body { padding: 20px; }
              button { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1 class="name">Jinal Vala</h1>
            <div class="subtitle">AI Engineer & Data Analytics Professional</div>
            <div class="contact-info">
              <span>Email: valajinal18@gmail.com</span>
              <span>Phone: +91 (Inquire via Email)</span>
              <span>LinkedIn: linkedin.com/in/jinal-vala/</span>
              <span>GitHub: github.com/Jinal0205</span>
            </div>
          </div>

          <div class="section-title">Professional Summary</div>
          <p style="font-size: 13px; color: #334155; margin: 0 0 20px 0;">
            Passionate computer science graduate holding a BCA with a 9+ CGPA across all sem. Enthusiastic about Artificial Intelligence, Generative AI, RAG, and automation. Actively learning how to combine AI tools with Data Analytics at Adani Skill Development Center to deliver actionable insights and optimize workflows. Experienced in building responsive user interfaces.
          </p>

          <div class="section-title">Education</div>
          ${educations.map(edu => `
            <div class="item">
              <div class="item-header">
                <span>${edu.degree}</span>
                <span>${edu.period}</span>
              </div>
              <div class="item-sub">
                <span>${edu.institution}</span>
                <span>${edu.grade || ''}</span>
              </div>
              <p style="font-size: 13px; color: #475569; margin: 4px 0 0 0;">${edu.details}</p>
            </div>
          `).join("")}

          <div class="section-title">Professional Experience</div>
          ${experiences.map(exp => `
            <div class="item">
              <div class="item-header">
                <span>${exp.role}</span>
                <span>${exp.period}</span>
              </div>
              <div class="item-sub">
                <span>${exp.company}</span>
              </div>
              <ul>
                ${exp.responsibilities.map(res => `<li>${res}</li>`).join("")}
              </ul>
            </div>
          `).join("")}

          <div class="section-title">Core Skills</div>
          <div class="badge-container">
            <span class="badge">Google Gemini</span>
            <span class="badge">n8n Automation</span>
            <span class="badge">RAG Applications</span>
            <span class="badge">AI Agents</span>
            <span class="badge">SQL</span>
            <span class="badge">Python</span>
            <span class="badge">JavaScript</span>
            <span class="badge">Bootstrap</span>
            <span class="badge">Tailwind CSS</span>
            <span class="badge">Data Visualization</span>
            <span class="badge">Django</span>
            <span class="badge">REST APIs</span>
          </div>

          <div class="section-title">Certifications</div>
          <div style="font-size: 13px; color: #334155;">
            ${certifications.map(cert => `<div style="margin-bottom: 5px;"><strong>${cert.name}</strong> - ${cert.issuer}</div>`).join("")}
          </div>

          <div class="section-title">Honors & Awards</div>
          <div style="font-size: 13px; color: #334155;">
            ${achievements.map(ach => `<div><strong>${ach.title}</strong>: ${ach.description}</div>`).join("")}
          </div>
          
          <script>
            window.onload = function() {
              window.print();
            }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Overlay background */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="relative w-full max-w-lg bg-white rounded-3xl p-6 md:p-8 shadow-2xl border border-slate-100 z-10 overflow-hidden"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 hover:bg-slate-100 text-slate-400 hover:text-slate-600 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="mb-6 flex items-start gap-4">
              <div className="p-3 bg-blue-50 text-primary rounded-2xl">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-slate-800">Jinal Vala's Resume</h3>
                <p className="text-xs text-slate-400 mt-0.5">Choose how you'd like to access the credentials</p>
              </div>
            </div>

            {/* Resume options */}
            <div className="space-y-4">
              
              {/* Option 1: Live Interactive Print (Creates perfect PDF) */}
              <button
                onClick={handlePrint}
                className="w-full text-left p-4 rounded-2xl bg-gradient-to-br from-blue-50/40 to-blue-500/5 hover:from-blue-50/60 hover:to-blue-500/10 border border-blue-100/80 hover:border-blue-200 transition-all flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Printer className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm text-slate-800">Print / Save as PDF</h4>
                    <p className="text-xs text-slate-500">Generate a clean, print-ready PDF resume</p>
                  </div>
                </div>
                <Star className="w-4 h-4 text-amber-500 fill-amber-500 animate-pulse" />
              </button>

              {/* Option 2: Copy Contact Info */}
              <button
                onClick={handleCopyEmail}
                className="w-full text-left p-4 rounded-2xl bg-slate-50 hover:bg-slate-100/80 border border-slate-200/50 transition-all flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-800 text-white flex items-center justify-center group-hover:scale-105 transition-transform">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm text-slate-800">Copy Contact Info</h4>
                    <p className="text-xs text-slate-500">Copy email for recruiter logs</p>
                  </div>
                </div>
                <div className="text-slate-400">
                  {copied ? (
                    <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied!</span>
                    </span>
                  ) : (
                    <span className="text-xs font-medium bg-slate-200 text-slate-600 px-2 py-0.5 rounded">Copy</span>
                  )}
                </div>
              </button>

            </div>

            {/* Note for Jinal about customizing the PDF resume download */}
            <div className="mt-6 pt-5 border-t border-slate-100 bg-slate-50/60 rounded-2xl p-4 border border-dashed border-slate-200/60">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block mb-1">Developer Tip for Jinal</span>
              <p className="text-xs text-slate-500 leading-relaxed">
                To hook up a direct PDF download, place your compiled PDF resume inside the <code>/public</code> directory as <code>resume.pdf</code>, and it will link directly!
              </p>
            </div>

            {/* Footer button to close */}
            <button
              onClick={onClose}
              className="w-full mt-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold rounded-xl transition-colors cursor-pointer"
            >
              Done
            </button>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
