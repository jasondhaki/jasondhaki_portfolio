"use client";

import { useLanguage } from "@/context/LanguageContext";
import { motion } from "framer-motion";

/** FR/EN switch, shown in the Navbar on every screen size. */
export default function LanguageToggle() {
  const { language, toggleLanguage, tr } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={tr("Passer le site en français", "Switch the site to English")}
      lang={tr("fr", "en")}
      className="flex items-center gap-2 py-3 font-mono text-[10px] cursor-pointer"
    >
      <span className={language === 'fr' ? 'text-workshop-accent font-bold' : 'text-workshop-slate'}>FR</span>
      <span className="block w-10 h-5 bg-workshop-slate/20 rounded-full relative border border-workshop-slate/30">
        <motion.span
          initial={false}
          animate={{ x: language === 'en' ? 20 : 2 }}
          className="block w-4 h-4 bg-workshop-accent rounded-full absolute left-0 top-[1px]"
        />
      </span>
      <span className={language === 'en' ? 'text-workshop-accent font-bold' : 'text-workshop-slate'}>EN</span>
    </button>
  );
}
