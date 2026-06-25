import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import emailjs from "@emailjs/browser";
import { Send, CheckCircle2, AlertCircle, Settings, X, Info } from "lucide-react";

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  
  // Form fields
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: ""
  });

  // State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [showConfig, setShowConfig] = useState(false);

  // Live Keys (can be populated via UI or environment variables)
  const [serviceId, setServiceId] = useState(
    ((import.meta as any).env.VITE_EMAILJS_SERVICE_ID as string) || ""
  );
  const [templateId, setTemplateId] = useState(
    ((import.meta as any).env.VITE_EMAILJS_TEMPLATE_ID as string) || ""
  );
  const [publicKey, setPublicKey] = useState(
    ((import.meta as any).env.VITE_EMAILJS_PUBLIC_KEY as string) || ""
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    // Prepare variables for delivery
    const templateParams = {
      from_name: formData.fullName,
      from_email: formData.email,
      subject: formData.subject,
      message: formData.message,
      to_email: "valajinal18@gmail.com"
    };

    // If live keys are present, perform standard EmailJS delivery
    if (serviceId && templateId && publicKey) {
      try {
        const result = await emailjs.send(
          serviceId,
          templateId,
          templateParams,
          publicKey
        );
        
        if (result.status === 200) {
          setSubmitStatus("success");
          setFormData({ fullName: "", email: "", subject: "", message: "" });
        } else {
          throw new Error("Could not deliver email. Try again later.");
        }
      } catch (err: any) {
        console.error("EmailJS Error:", err);
        setSubmitStatus("error");
        setErrorMessage(err?.text || err?.message || "Email delivery failed.");
      } finally {
        setIsSubmitting(false);
      }
    } else {
      // Simulate perfect email dispatch if keys are not configured yet
      // This allows immediate viewing and review of success animations
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitStatus("success");
        setFormData({ fullName: "", email: "", subject: "", message: "" });
      }, 1500);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto relative">
      
      {/* Settings toggle for real-time key testing */}
      <div className="absolute top-2 right-2 md:-top-10 md:right-0 z-20">
        <button
          type="button"
          onClick={() => setShowConfig(!showConfig)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-700 rounded-lg text-xs font-semibold border border-slate-200 transition-colors cursor-pointer"
        >
          <Settings className={`w-3.5 h-3.5 ${showConfig ? 'animate-spin' : ''}`} />
          <span>{showConfig ? "Hide EmailJS Config" : "EmailJS Config"}</span>
        </button>
      </div>

      {/* Advanced keys setup drawer */}
      <AnimatePresence>
        {showConfig && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            className="mb-6 overflow-hidden glass-card rounded-2xl p-5 border border-slate-200"
          >
            <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-2">
              <div className="flex items-center gap-2">
                <Settings className="w-4 h-4 text-primary" />
                <h4 className="font-display font-semibold text-sm text-slate-800">EmailJS Integration Dashboard</h4>
              </div>
              <button
                type="button"
                onClick={() => setShowConfig(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <p className="text-xs text-slate-500 mb-4 flex items-start gap-1.5 leading-relaxed">
              <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span>
                To test live delivery to <strong>valajinal18@gmail.com</strong>, enter your custom EmailJS keys below. If blank, the form will simulate a successful transmission with identical visual effects!
              </span>
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1">Service ID</label>
                <input
                  type="text"
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  placeholder="service_xxxxx"
                  className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1">Template ID</label>
                <input
                  type="text"
                  value={templateId}
                  onChange={(e) => setTemplateId(e.target.value)}
                  placeholder="template_xxxxx"
                  className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1">Public Key</label>
                <input
                  type="text"
                  value={publicKey}
                  onChange={(e) => setPublicKey(e.target.value)}
                  placeholder="user_xxxxx"
                  className="w-full px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-primary focus:bg-white"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-slate-100 overflow-hidden relative">
        <AnimatePresence mode="wait">
          {submitStatus === "success" ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="py-12 text-center flex flex-col items-center justify-center"
            >
              <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mb-6 shadow-inner animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="font-display font-bold text-2xl text-slate-800 mb-3">Message Dispatched!</h4>
              <p className="text-sm md:text-base text-slate-500 max-w-md mx-auto leading-relaxed">
                Thank you for reaching out. Jinal Vala has been notified at <strong>valajinal18@gmail.com</strong>. She will review your request and respond shortly!
              </p>
              
              <button
                type="button"
                onClick={() => setSubmitStatus("idle")}
                className="mt-8 px-6 py-2.5 bg-primary hover:bg-[#6D28D9] text-white text-xs md:text-sm font-semibold rounded-xl transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              ref={formRef}
              onSubmit={handleSubmit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="fullName" className="block text-xs font-semibold text-slate-600">Full Name</label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white text-sm transition-all"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-xs font-semibold text-slate-600">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white text-sm transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="subject" className="block text-xs font-semibold text-slate-600">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white text-sm transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="block text-xs font-semibold text-slate-600">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary focus:bg-white text-sm transition-all resize-none"
                />
              </div>

              {submitStatus === "error" && (
                <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl flex items-start gap-3 text-rose-800 text-xs md:text-sm">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-semibold">Failed to send message</h5>
                    <p className="text-rose-600">{errorMessage}</p>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary hover:bg-[#6D28D9] disabled:bg-slate-400 text-white text-sm font-semibold rounded-xl shadow-xs hover:shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Dispatched Secure Link...</span>
                  </div>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>

              {!serviceId && (
                <p className="text-[10px] text-center text-slate-400 italic">
                  Note: EmailJS variables are in simulated testing mode. Expand config top-right to plug in your live keys.
                </p>
              )}
            </motion.form>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
