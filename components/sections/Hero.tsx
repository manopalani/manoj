"use client";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { Github, Linkedin, Mail, Download, ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";
import { personalInfo } from "@/lib/data";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  const scrollToContact = () =>
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden"
    >
      {/* Background gradient blobs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-cyan-500/15 rounded-full blur-3xl animate-pulse-slow pointer-events-none" style={{ animationDelay: "2s" }} />
      <div className="absolute top-3/4 left-1/3 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl animate-pulse-slow pointer-events-none" style={{ animationDelay: "4s" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text content */}
          <motion.div variants={container} initial="hidden" animate="show">
            <motion.div variants={item} className="flex items-center gap-2 mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Available for opportunities
              </span>
            </motion.div>

            <motion.h1 variants={item} className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-4 leading-[1.05]">
              Hi, I&apos;m{" "}
              <span className="gradient-text">{personalInfo.name}</span>
            </motion.h1>

            <motion.div variants={item} className="text-2xl sm:text-3xl font-semibold text-muted-foreground mb-6 h-10">
              <TypeAnimation
                sequence={[
                  "Full-Stack Developer", 2000,
                  "React Enthusiast", 1500,
                  "UI/UX Craftsman", 1500,
                  "Problem Solver", 1500,
                  "Open Source Contributor", 1500,
                ]}
                repeat={Infinity}
                wrapper="span"
                className="text-foreground/80"
              />
            </motion.div>

            <motion.p variants={item} className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg">
              {personalInfo.tagline}
            </motion.p>

            <motion.div variants={item} className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
              <MapPin size={14} className="text-primary" />
              {personalInfo.location}
            </motion.div>

            <motion.div variants={item} className="flex flex-wrap gap-3">
              <motion.a
                href={personalInfo.resumeUrl}
                download
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity shadow-lg shadow-primary/30"
              >
                <Download size={16} />
                Download Resume
              </motion.a>
              <motion.button
                onClick={scrollToContact}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border text-foreground font-medium hover:bg-secondary transition-colors"
              >
                Contact Me
                <ArrowRight size={16} />
              </motion.button>
            </motion.div>

            <motion.div variants={item} className="flex items-center gap-4 mt-8">
              {[
                { icon: Github, href: personalInfo.github, label: "GitHub" },
                { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
                { icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="p-2.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Avatar / Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Decorative rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-8 rounded-full border border-dashed border-primary/20"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 rounded-full border border-dashed border-cyan-500/20"
              />

              {/* Avatar container */}
              <div className="relative w-72 h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden glass-card glow-violet animate-float">
                {/* Gradient fallback */}
                <div className="absolute inset-0 bg-gradient-to-br from-violet-600/30 via-cyan-500/20 to-emerald-500/20 rounded-full" />
                {/* Initial monogram */}
                <div className="absolute inset-0 flex items-center justify-center text-7xl font-bold gradient-text select-none">
                  MP
                </div>
                {/* If you add avatar.png to /public, this will show */}
                <Image
                  src={personalInfo.avatar}
                  alt={personalInfo.name}
                  fill
                  className="object-cover rounded-full"
                  onError={() => {}}
                  priority
                />
              </div>

              {/* Floating stats */}
              {[
                { label: "Projects", value: personalInfo.stats.projects, x: "-right-4", y: "top-8" },
                { label: "Experience", value: personalInfo.stats.experience + " yrs", x: "-left-8", y: "bottom-12" },
              ].map(({ label, value, x, y }) => (
                <motion.div
                  key={label}
                  className={`absolute ${x} ${y} glass-card rounded-xl px-4 py-3 text-center shadow-xl`}
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: label === "Experience" ? 1.5 : 0 }}
                >
                  <div className="text-lg font-bold text-primary">{value}</div>
                  <div className="text-xs text-muted-foreground">{label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span className="text-xs text-muted-foreground">Scroll down</span>
          <motion.div
            className="w-5 h-8 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-1.5"
          >
            <motion.div
              className="w-1 h-2 rounded-full bg-primary"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
