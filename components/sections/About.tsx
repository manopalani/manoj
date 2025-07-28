"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import CountUp from "react-countup";
import { User, Target, Zap, Code2 } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { personalInfo } from "@/lib/data";

const stats = [
  { label: "Years Experience", value: 2, suffix: "+", icon: Zap },
  { label: "Projects Completed", value: 15, suffix: "+", icon: Code2 },
  { label: "Technologies", value: 20, suffix: "+", icon: Target },
  { label: "Certifications", value: 4, suffix: "+", icon: User },
];

const strengths = [
  "Clean, maintainable code",
  "Strong problem-solving skills",
  "Full-stack proficiency",
  "Team collaboration",
  "Continuous learner",
  "Attention to detail",
];

export default function About() {
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true });

  return (
    <SectionWrapper id="about" title="About Me" subtitle="Who I Am">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        {/* Left: Text */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-2xl p-6 space-y-4"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-primary/10">
                <User size={18} className="text-primary" />
              </div>
              <h3 className="font-semibold">Professional Summary</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">{personalInfo.about}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-card rounded-2xl p-6 space-y-4"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-cyan-500/10">
                <Target size={18} className="text-cyan-500" />
              </div>
              <h3 className="font-semibold">Career Objective</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">{personalInfo.objective}</p>
          </motion.div>

          {/* Key strengths */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-emerald-500/10">
                <Zap size={18} className="text-emerald-500" />
              </div>
              <h3 className="font-semibold">Key Strengths</h3>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {strengths.map((s, i) => (
                <motion.div
                  key={s}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                  {s}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right: Stats */}
        <div ref={statsRef} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            {stats.map(({ label, value, suffix, icon: Icon }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass-card rounded-2xl p-6 text-center hover:glow-violet transition-all duration-300"
              >
                <div className="inline-flex p-3 rounded-xl bg-primary/10 mb-3">
                  <Icon size={22} className="text-primary" />
                </div>
                <div className="text-4xl font-bold gradient-text mb-1">
                  {statsInView ? (
                    <CountUp end={value} duration={2} suffix={suffix} />
                  ) : (
                    `0${suffix}`
                  )}
                </div>
                <div className="text-sm text-muted-foreground">{label}</div>
              </motion.div>
            ))}
          </div>

          {/* Quick facts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="glass-card rounded-2xl p-6"
          >
            <h3 className="font-semibold mb-4">Quick Facts</h3>
            <div className="space-y-3">
              {[
                { label: "Location", value: personalInfo.location },
                { label: "Email", value: personalInfo.email },
                { label: "Availability", value: "Open to opportunities" },
                { label: "Work Type", value: "Remote / Hybrid / On-site" },
              ].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{label}</span>
                  <span className="font-medium">{value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}
