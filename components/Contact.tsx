import type { Content } from "@/data/content";
import { personalInfo } from "@/data/personal";
import ContactForm from "./ContactForm";

export default function Contact({ t }: { t: Content["contact"] }) {
  const link = "link inline-flex min-h-11 items-center break-all";
  return (
    <section id="contact" className="section bg-raised">
      <div className="shell grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="section-title">{t.title}</h2>
          <p className="mt-5 max-w-prose text-lg text-muted">{t.intro}</p>
          <h3 className="mt-10 text-xl">{t.or}</h3>
          <ul className="mt-3 text-lg">
            <li><a className={link} href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a></li>
            <li><a className={link} href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a className={link} href={personalInfo.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a className={link} href={personalInfo.cv} download="Jason_Dhaki_CV.pdf">{t.cv}</a></li>
          </ul>
        </div>
        <div className="lg:col-span-7">
          <ContactForm t={t} />
        </div>
      </div>
    </section>
  );
}
