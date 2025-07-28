"use client";
import { useState } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { skills } from "@/lib/data";

const categories = ["All", "Frontend", "Backend", "Database", "Cloud", "DevOps", "Tools"];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  const filtered = skills.filter(
    (s) => activeCategory === "All" || s.category === activeCategory
  );

  const getBarColor = (level: number) => {
    if (level >= 85) return "from-emerald-500 to-cyan-500";
    if (level >= 70) return "from-violet-500 to-cyan-500";
    return "from-violet-500 to-rose-500";
  };

  return (
    <SectionWrapper id="skills" title="Skills & Expertise" subtitle="What I Work With">
      {/* Category tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map((cat) => (
          <motion.button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
              activeCategory === cat
                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            {cat}
          </motion.button>
        ))}
      </div>

      {/* Skills grid */}
      <motion.div
        ref={ref}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        layout
      >
        {filtered.map((skill, i) => (
          <motion.div
            key={skill.name}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: i * 0.04 }}
            whileHover={{ y: -3 }}
            className="glass-card rounded-xl p-5 hover:glow-violet transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-medium text-sm">{skill.name}</span>
              <span className="text-xs font-mono text-primary">{skill.level}%</span>
            </div>

            {/* Track */}
            <div className="h-2 rounded-full bg-secondary overflow-hidden">
              <motion.div
                className={`h-full rounded-full bg-gradient-to-r ${getBarColor(skill.level)}`}
                initial={{ width: 0 }}
                animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                transition={{ duration: 1.2, delay: i * 0.04, ease: "easeOut" }}
              />
            </div>

            <div className="mt-2 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{skill.category}</span>
              <span className="text-xs text-muted-foreground">
                {skill.level >= 85 ? "Expert" : skill.level >= 70 ? "Advanced" : "Intermediate"}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
