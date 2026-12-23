import type { Content } from "@/data/content";
import { projects } from "@/data/projects";
import WireframeToggle from "./WireframeToggle";

export default function Footer({ t }: { t: Content["footer"] }) {
  const repo = projects.find((p) => p.id === "portfolio-web")?.repoUrl;
  return (
    <footer className="border-t border-line py-8">
      <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-muted">
        <p>© {new Date().getFullYear()} Jason Dhaki</p>
        <div className="flex flex-wrap items-center gap-x-8">
          <WireframeToggle on={t.inspect} off={t.inspectOff} />
          <a className="link inline-flex min-h-11 items-center" href={repo} target="_blank" rel="noopener noreferrer">
            {t.source}
          </a>
        </div>
      </div>
    </footer>
  );
}
