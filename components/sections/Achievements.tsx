"use client";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { achievements } from "@/lib/data";

export default function Achievements() {
  return (
    <SectionWrapper id="achievements" title="Achievements" subtitle="Milestones" className="bg-secondary/30">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
        {achievements.map((ach, i) => (
          <motion.div
            key={ach.id}
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            whileHover={{ y: -4 }}
            className="glass-card rounded-2xl p-6 flex items-start gap-4 hover:glow-violet transition-all duration-300"
          >
            <div className="text-3xl flex-shrink-0">{ach.icon}</div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold">{ach.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{ach.description}</p>
              <span className="text-xs text-primary mt-2 inline-block">{ach.date}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
