"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, ChevronDown, ChevronUp, Star } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { experiences } from "@/lib/data";

export default function Experience() {
  const [expanded, setExpanded] = useState<string | null>(experiences[0]?.id ?? null);

  return (
    <SectionWrapper id="experience" title="Work Experience" subtitle="My Journey" className="bg-secondary/30">
      <div className="relative max-w-4xl mx-auto">
        {/* Vertical line */}
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-cyan-500/30 to-transparent" />

        <div className="space-y-8">
          {experiences.map((exp, i) => {
            const isLeft = i % 2 === 0;
            const isOpen = expanded === exp.id;

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`relative flex items-start gap-6 md:gap-0 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background shadow-lg shadow-primary/30 mt-6" />

                {/* Spacer for opposite side */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />

                {/* Card */}
                <div className="ml-12 md:ml-0 md:w-[calc(50%-2rem)]">
                  <motion.div
                    whileHover={{ y: -3 }}
                    className="glass-card rounded-2xl overflow-hidden hover:glow-violet transition-all duration-300"
                  >
                    {/* Header */}
                    <button
                      onClick={() => setExpanded(isOpen ? null : exp.id)}
                      className="w-full p-6 text-left"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <div className="p-1.5 rounded-lg bg-primary/10">
                              <Briefcase size={14} className="text-primary" />
                            </div>
                            <span className="text-xs font-medium text-primary uppercase tracking-wide">
                              {exp.company}
                            </span>
                          </div>
                          <h3 className="font-bold text-lg">{exp.role}</h3>
                          <div className="flex flex-wrap gap-3 mt-2 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar size={11} /> {exp.duration}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin size={11} /> {exp.location}
                            </span>
                          </div>
                        </div>
                        <div className="flex-shrink-0 p-1.5 rounded-lg hover:bg-secondary transition-colors">
                          {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </div>
                      </div>

                      {/* Tech stack preview */}
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {exp.technologies.slice(0, 4).map((tech) => (
                          <span key={tech} className="px-2 py-0.5 text-xs rounded-full bg-primary/10 text-primary">
                            {tech}
                          </span>
                        ))}
                        {exp.technologies.length > 4 && (
                          <span className="px-2 py-0.5 text-xs rounded-full bg-secondary text-muted-foreground">
                            +{exp.technologies.length - 4}
                          </span>
                        )}
                      </div>
                    </button>

                    {/* Expanded content */}
                    <motion.div
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 space-y-4 border-t border-border pt-4">
                        <div>
                          <h4 className="text-sm font-semibold mb-2">Responsibilities</h4>
                          <ul className="space-y-2">
                            {exp.description.map((d, j) => (
                              <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                                {d}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {exp.achievements.length > 0 && (
                          <div>
                            <h4 className="text-sm font-semibold mb-2 flex items-center gap-1">
                              <Star size={13} className="text-amber-500" /> Key Achievements
                            </h4>
                            <ul className="space-y-2">
                              {exp.achievements.map((a, j) => (
                                <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                                  <span className="w-1 h-1 rounded-full bg-amber-500 mt-2 flex-shrink-0" />
                                  {a}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <div>
                          <h4 className="text-sm font-semibold mb-2">Full Tech Stack</h4>
                          <div className="flex flex-wrap gap-1.5">
                            {exp.technologies.map((tech) => (
                              <span key={tech} className="px-2.5 py-1 text-xs rounded-lg bg-secondary text-muted-foreground">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
