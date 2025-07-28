"use client";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { techStack } from "@/lib/data";

const techColors: Record<string, string> = {
  React: "from-cyan-500/20 to-cyan-500/5 border-cyan-500/30 text-cyan-500",
  "Next.js": "from-foreground/10 to-foreground/5 border-foreground/20 text-foreground",
  TypeScript: "from-blue-500/20 to-blue-500/5 border-blue-500/30 text-blue-500",
  "Node.js": "from-emerald-500/20 to-emerald-500/5 border-emerald-500/30 text-emerald-500",
  MongoDB: "from-emerald-600/20 to-emerald-600/5 border-emerald-600/30 text-emerald-600",
  PostgreSQL: "from-blue-600/20 to-blue-600/5 border-blue-600/30 text-blue-600",
  "Tailwind CSS": "from-cyan-400/20 to-cyan-400/5 border-cyan-400/30 text-cyan-400",
  "Framer Motion": "from-violet-500/20 to-violet-500/5 border-violet-500/30 text-violet-500",
  Docker: "from-blue-400/20 to-blue-400/5 border-blue-400/30 text-blue-400",
  AWS: "from-amber-500/20 to-amber-500/5 border-amber-500/30 text-amber-500",
  Git: "from-rose-500/20 to-rose-500/5 border-rose-500/30 text-rose-500",
  Firebase: "from-amber-600/20 to-amber-600/5 border-amber-600/30 text-amber-600",
  Vercel: "from-foreground/10 to-foreground/5 border-foreground/20 text-foreground",
};

const getColor = (tech: string) =>
  techColors[tech] ?? "from-violet-500/20 to-violet-500/5 border-violet-500/30 text-violet-500";

export default function TechStack() {
  const doubled = [...techStack, ...techStack];

  return (
    <SectionWrapper id="techstack" title="Tech Stack" subtitle="My Arsenal">
      {/* Marquee row 1 */}
      <div className="overflow-hidden mb-4 relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        <motion.div
          className="flex gap-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {doubled.map((tech, i) => (
            <motion.div
              key={`${tech}-${i}`}
              whileHover={{ scale: 1.1, y: -3 }}
              className={`flex-shrink-0 px-5 py-2.5 rounded-full bg-gradient-to-br border text-sm font-medium whitespace-nowrap ${getColor(tech)}`}
            >
              {tech}
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Marquee row 2 (reversed) */}
      <div className="overflow-hidden relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        <motion.div
          className="flex gap-4"
          animate={{ x: ["-50%", "0%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        >
          {[...doubled].reverse().map((tech, i) => (
            <motion.div
              key={`rev-${tech}-${i}`}
              whileHover={{ scale: 1.1, y: -3 }}
              className={`flex-shrink-0 px-5 py-2.5 rounded-full bg-gradient-to-br border text-sm font-medium whitespace-nowrap ${getColor(tech)}`}
            >
              {tech}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
