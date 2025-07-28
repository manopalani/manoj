"use client";
import { motion } from "framer-motion";
import { Award, ExternalLink, Calendar } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { certifications } from "@/lib/data";

export default function Certifications() {
  return (
    <SectionWrapper id="certifications" title="Certifications" subtitle="Professional Credentials">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {certifications.map((cert, i) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -5, scale: 1.02 }}
            className="glass-card rounded-2xl p-5 hover:glow-violet transition-all duration-300 relative group"
          >
            {/* Badge icon */}
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center mb-4 shadow-lg shadow-primary/30">
              <Award size={22} className="text-white" />
            </div>

            <h3 className="font-semibold text-sm leading-tight mb-2">{cert.name}</h3>
            <p className="text-xs text-primary font-medium mb-1">{cert.issuer}</p>
            <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
              <Calendar size={10} />
              {cert.date}
            </div>

            {cert.credentialId && (
              <p className="text-xs text-muted-foreground mb-3 font-mono truncate">
                ID: {cert.credentialId}
              </p>
            )}

            {cert.url && (
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
              >
                <ExternalLink size={11} /> Verify
              </a>
            )}

            {/* Shine effect on hover */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
