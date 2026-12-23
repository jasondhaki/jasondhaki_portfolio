import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Content, Lang } from "@/data/content";
import { projects, type Project } from "@/data/projects";

type Copy = Content["projects"];
interface ItemProps {
  project: Project;
  t: Copy;
  lang: Lang;
}

function Links({ project, t, lang }: ItemProps) {
  const links = [
    { href: project.siteUrl, label: project.previewOnly ? t.preview : t.site },
    { href: project.repoUrl, label: t.source },
  ].filter((l) => l.href);
  if (!links.length) return null;
  return (
    <p className="mt-5 flex flex-wrap gap-x-7">
      {links.map(({ href, label }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="link inline-flex min-h-11 items-center gap-1.5 font-semibold"
        >
          {label}
          <ArrowUpRight size={17} aria-hidden />
          <span className="sr-only">
            : {project.title[lang]} ({t.newTab})
          </span>
        </a>
      ))}
    </p>
  );
}

function Stack({ project, t, lang }: ItemProps) {
  return (
    <p className="mt-4 text-muted">
      <span className="sr-only">{t.stack}: </span>
      {project.stack[lang].join(", ")}
    </p>
  );
}

function Notes({ notes }: { notes: string[] }) {
  return (
    <ul className="space-y-2.5">
      {notes.map((note) => (
        <li key={note} className="relative pl-6 before:absolute before:left-0 before:top-[0.55em] before:size-2 before:bg-indigo">
          {note}
        </li>
      ))}
    </ul>
  );
}

function Shot({ project, sizes }: { project: Project; sizes: string }) {
  if (!project.image) return null;
  return (
    <div className="cut relative aspect-[16/10] overflow-hidden bg-raised">
      <Image src={project.image} alt="" fill sizes={sizes} className={`object-cover ${project.photo ? "" : "object-left-top"}`} />
    </div>
  );
}

function Figure({ project, lang }: { project: Project; lang: Lang }) {
  if (!project.figure) return null;
  return (
    <figure className="cut flex aspect-[16/10] flex-col justify-center gap-7 bg-raised p-7 sm:p-12">
      <figcaption className="text-lg font-semibold">{project.figure.caption[lang]}</figcaption>
      {project.figure.bars.map((bar, i) => (
        <div key={bar.label.en}>
          <p className="flex items-baseline justify-between gap-4">
            <span className="text-muted">{bar.label[lang]}</span>
            <span className="font-display text-3xl font-semibold sm:text-4xl">
              {bar.value}
              {lang === "fr" ? "\u00a0%" : "%"}
            </span>
          </p>
          <div className="mt-2 h-4 bg-ground">
            <div className={`h-full ${i === 0 ? "bg-lime" : "bg-indigo"}`} style={{ width: `${bar.value}%` }} />
          </div>
        </div>
      ))}
    </figure>
  );
}

function FeaturedProject({ project, t, lang }: ItemProps) {
  const text = project.text[lang];
  return (
    <li className="grid items-start gap-8 lg:grid-cols-12 lg:gap-14">
      <div className="lg:col-span-7">
        <Shot project={project} sizes="(min-width: 1024px) 660px, 100vw" />
        <Figure project={project} lang={lang} />
      </div>
      <div className="lg:col-span-5">
        <h3 className="text-3xl lg:text-4xl">{project.title[lang]}</h3>
        {text.credit && <p className="mt-2 text-periwinkle">{text.credit}</p>}
        <p className="mt-4 text-lg">{text.summary}</p>
        <div className="mt-5 text-muted">
          <Notes notes={text.notes} />
        </div>
        <Stack project={project} t={t} lang={lang} />
        <Links project={project} t={t} lang={lang} />
      </div>
    </li>
  );
}

function SmallProject({ project, t, lang }: ItemProps) {
  const text = project.text[lang];
  return (
    <li>
      <Shot project={project} sizes="(min-width: 768px) 560px, 100vw" />
      <h4 className="mt-6 font-display text-2xl font-semibold leading-tight">{project.title[lang]}</h4>
      {text.credit && <p className="mt-1.5 text-periwinkle">{text.credit}</p>}
      <p className="mt-3">{text.summary}</p>
      <Stack project={project} t={t} lang={lang} />
      <details className="mt-3">
        <summary className="flex min-h-11 w-fit cursor-pointer items-center gap-2 font-semibold hover:text-lime">
          <span aria-hidden className="chevron" />
          {t.how}
          <span className="sr-only">: {project.title[lang]}</span>
        </summary>
        <div className="pb-2 pt-2 text-muted">
          <Notes notes={text.notes} />
        </div>
      </details>
      <Links project={project} t={t} lang={lang} />
    </li>
  );
}

export default function Projects({ t, lang }: { t: Copy; lang: Lang }) {
  return (
    <section id="projects" className="section">
      <div className="shell">
        <h2 className="section-title">{t.title}</h2>
        <p className="mt-5 max-w-prose text-lg text-muted">{t.intro}</p>
        <ul className="mt-14 space-y-20 lg:mt-20 lg:space-y-28">
          {projects.filter((p) => p.featured).map((p) => (
            <FeaturedProject key={p.id} project={p} t={t} lang={lang} />
          ))}
        </ul>
        <h3 className="mt-24 text-3xl lg:mt-32 lg:text-4xl">{t.more}</h3>
        <ul className="mt-10 grid gap-x-12 gap-y-16 md:grid-cols-2">
          {projects.filter((p) => !p.featured).map((p) => (
            <SmallProject key={p.id} project={p} t={t} lang={lang} />
          ))}
        </ul>
      </div>
    </section>
  );
}
