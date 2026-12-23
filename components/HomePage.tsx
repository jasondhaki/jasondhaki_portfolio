import { content, type Lang } from "@/data/content";
import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Footer from "./Footer";
import Header from "./Header";
import Hero from "./Hero";
import Projects from "./Projects";
import SkillWires from "./SkillWires";

export default function HomePage({ lang }: { lang: Lang }) {
  const t = content[lang];
  return (
    <>
      <a href="#main" className="btn btn-primary fixed left-4 top-3 z-50 -translate-y-24 focus:translate-y-0">
        {t.nav.skip}
      </a>
      <Header t={t.nav} lang={lang} />
      <main id="main">
        <Hero t={t.hero} />
        <Projects t={t.projects} lang={lang} />
        <section id="skills" className="section bg-raised">
          <div className="shell">
            <h2 className="section-title">{t.skills.title}</h2>
            <p className="mt-5 max-w-prose text-lg text-muted">{t.skills.intro}</p>
            <SkillWires t={t.skills} lang={lang} />
          </div>
        </section>
        <About t={t.about} />
        <Career t={t.career} />
        <Contact t={t.contact} />
      </main>
      <Footer t={t.footer} />
    </>
  );
}
