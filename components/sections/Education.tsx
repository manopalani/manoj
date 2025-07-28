"use client";
import { motion } from "framer-motion";
import { GraduationCap, Calendar } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <SectionWrapper id="education" title="Education" subtitle="Academic Background" className="bg-secondary/30">
      <div className="max-w-3xl mx-auto space-y-6">
        {education.map((edu, i) => (
          <motion.div
            key={edu.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            whileHover={{ y: -3 }}
            className="glass-card rounded-2xl p-6 hover:glow-violet transition-all duration-300"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-primary/10 flex-shrink-0">
                <GraduationCap size={22} className="text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between flex-wrap gap-2">
                  <div>
                    <h3 className="font-bold text-lg">{edu.degree}</h3>
                    <p className="text-primary font-medium text-sm">{edu.institution}</p>
                    <p className="text-muted-foreground text-sm">{edu.field}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-1">
                      <Calendar size={12} />
                      {edu.duration}
                    </div>
                    {edu.grade && (
                      <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-emerald-500/10 text-emerald-500">
                        {edu.grade}
                      </span>
                    )}
                  </div>
                </div>
                {edu.activities && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {edu.activities.map((act) => (
                      <span key={act} className="px-2 py-0.5 text-xs rounded-full bg-secondary text-muted-foreground">
                        {act}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
