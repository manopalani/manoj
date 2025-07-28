"use client";
import { motion } from "framer-motion";
import { Quote, Linkedin } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <SectionWrapper id="testimonials" title="What People Say" subtitle="Testimonials" className="bg-secondary/30">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            whileHover={{ y: -5 }}
            className="glass-card rounded-2xl p-6 relative hover:glow-violet transition-all duration-300"
          >
            {/* Quote icon */}
            <div className="absolute top-5 right-5 opacity-15">
              <Quote size={40} className="text-primary" />
            </div>

            {/* Stars */}
            <div className="flex gap-0.5 mb-4">
              {Array(5).fill(0).map((_, j) => (
                <span key={j} className="text-amber-400 text-sm">★</span>
              ))}
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed mb-5 italic">
              &ldquo;{t.content}&rdquo;
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Avatar initials */}
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {t.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                  <p className="text-xs text-primary">{t.company}</p>
                </div>
              </div>
              {t.linkedin && (
                <a
                  href={t.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={16} />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center text-sm text-muted-foreground mt-8"
      >
        💡 <em>Update testimonials in <code className="font-mono text-primary">lib/data.ts</code></em>
      </motion.p>
    </SectionWrapper>
  );
}
