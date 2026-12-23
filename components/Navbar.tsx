"use client";

import { motion } from "framer-motion";
import { scrollToSection } from "@/lib/scroll";
import { useLanguage } from "@/context/LanguageContext";
import LanguageToggle from "./LanguageToggle";

/**
 * navLinks: Recalibrated navigation array.
 * Removed "LOGS" to match the updated Sector flow.
 */
const navLinks = [
  { name: "HOME", fr: "ACCUEIL", id: "hero" },
  { name: "BIO", fr: "BIO", id: "bio" },
  { name: "SKILLS", fr: "COMPÉTENCES", id: "skills" },
  { name: "PROJECTS", fr: "PROJETS", id: "projects" },
  { name: "CONTACT", fr: "CONTACT", id: "contact" },
];

export default function Navbar() {
  const { tr } = useLanguage();
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 w-full z-[100] bg-slate-950/50 backdrop-blur-md border-b border-workshop-accent/20"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* System Identifier */}
        <span className="font-mono text-workshop-accent font-bold tracking-tighter cursor-default">
          JASON_DHAKI.SYS
        </span>
        
        <div className="flex items-center gap-4 md:gap-8">
        {/* Desktop Command Terminal Links */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="text-[10px] font-mono text-slate-400 hover:text-workshop-accent transition-colors tracking-widest uppercase"
            >
              {tr(link.name, link.fr)}
            </button>
          ))}
        </div>
        
        {/* Mobile Status Indicator */}
        <div className="hidden min-[380px]:block md:hidden text-[10px] font-mono text-workshop-accent animate-pulse">
          {tr("SYSTEM_ONLINE", "EN_LIGNE")}
        </div>
        <LanguageToggle />
        </div>
      </div>
    </motion.nav>
  );
}