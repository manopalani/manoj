"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle2 } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { personalInfo } from "@/lib/data";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    // Simulate sending — wire up EmailJS or a serverless function here
    await new Promise((r) => setTimeout(r, 1500));
    setSending(false);
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 5000);
  };

  const contactItems = [
    { icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: Phone, label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { icon: MapPin, label: "Location", value: personalInfo.location, href: "#" },
    { icon: Github, label: "GitHub", value: "github.com/manojp", href: personalInfo.github },
    { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/manoj-p", href: personalInfo.linkedin },
  ];

  return (
    <SectionWrapper id="contact" title="Get In Touch" subtitle="Contact">
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Left: contact info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <p className="text-muted-foreground leading-relaxed">
            I&apos;m always open to new opportunities, collaborations, or just a friendly chat about tech.
            Feel free to reach out — I&apos;ll get back to you as soon as possible!
          </p>

          <div className="space-y-4">
            {contactItems.map(({ icon: Icon, label, value, href }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                whileHover={{ x: 5 }}
                className="flex items-center gap-4 p-4 glass-card rounded-xl hover:glow-violet transition-all duration-300 group"
              >
                <div className="p-2.5 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Icon size={18} className="text-primary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="text-sm font-medium">{value}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Right: form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-2xl p-6 space-y-4"
        >
          <h3 className="font-semibold text-lg mb-2">Send a Message</h3>

          <div className="grid grid-cols-2 gap-4">
            {[
              { id: "name", label: "Name", type: "text", placeholder: "Your name", colSpan: 1 },
              { id: "email", label: "Email", type: "email", placeholder: "your@email.com", colSpan: 1 },
            ].map(({ id, label, type, placeholder }) => (
              <div key={id}>
                <label htmlFor={id} className="block text-xs font-medium text-muted-foreground mb-1.5">
                  {label}
                </label>
                <input
                  id={id}
                  type={type}
                  placeholder={placeholder}
                  required
                  value={form[id as keyof typeof form]}
                  onChange={(e) => setForm((f) => ({ ...f, [id]: e.target.value }))}
                  className="w-full px-3 py-2.5 text-sm rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
            ))}
          </div>

          <div>
            <label htmlFor="subject" className="block text-xs font-medium text-muted-foreground mb-1.5">
              Subject
            </label>
            <input
              id="subject"
              type="text"
              placeholder="What is this about?"
              required
              value={form.subject}
              onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
              className="w-full px-3 py-2.5 text-sm rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-xs font-medium text-muted-foreground mb-1.5">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              placeholder="Tell me about your project or just say hi!"
              required
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              className="w-full px-3 py-2.5 text-sm rounded-lg bg-secondary border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
            />
          </div>

          <motion.button
            type="submit"
            disabled={sending || sent}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 disabled:opacity-60 transition-all shadow-lg shadow-primary/30"
          >
            {sent ? (
              <>
                <CheckCircle2 size={18} />
                Message Sent!
              </>
            ) : sending ? (
              <>
                <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send size={16} />
                Send Message
              </>
            )}
          </motion.button>

          <p className="text-xs text-muted-foreground text-center">
            💡 Wire up <a href="https://www.emailjs.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">EmailJS</a> or a serverless function to make the form live.
          </p>
        </motion.form>
      </div>
    </SectionWrapper>
  );
}
