"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { scrollToSection } from "@/lib/scroll";

/**
 * Navigation: A floating HUD Side-Bar.
 * Recalibrated to 6 sectors (00-05) after removing the Process Log.
 */
export default function Navigation() {
  const { tr } = useLanguage();

  const navItems = [
    { id: "hero",     label: tr("INIT", "INIT") },
    { id: "bio",      label: tr("NARRATIVE", "RÉCIT") },
    { id: "career",   label: tr("HISTORY", "PARCOURS") },
    { id: "skills",   label: tr("SYS_MAP", "CARTE_SYS") },
    { id: "projects", label: tr("SHOWROOM", "GALERIE") },
    { id: "contact",  label: tr("COMMS", "CONTACT") },
  ];

  return (
    <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-[100] hidden xl:flex flex-col gap-8 items-end">
      {navItems.map((item, idx) => (
        <button
          key={item.id}
          onClick={() => scrollToSection(item.id)}
          className="group flex items-center gap-4 transition-all bg-transparent border-none cursor-pointer p-0"
        >
          {/* Label: HUD text that slides in on hover */}
          <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0 font-mono text-[10px] text-workshop-accent tracking-tighter text-right">
            {"// "}{item.label}
          </span>
          
          {/* Visual Index: Automatically recalibrated to 00-05 */}
          <div className="relative flex items-center justify-center w-8">
            <span className="font-mono text-[9px] text-workshop-slate group-hover:text-white transition-colors">
              0{idx}
            </span>
            
            {/* Sector Indicator Line */}
            <motion.div 
              className="absolute -right-2 w-[1px] h-4 bg-workshop-slate/20 group-hover:bg-workshop-accent transition-colors" 
              whileHover={{ height: 24 }}
            />
          </div>
        </button>
      ))}
    </nav>
  );
}