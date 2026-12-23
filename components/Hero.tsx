import { Download } from "lucide-react";
import type { Content } from "@/data/content";
import { personalInfo } from "@/data/personal";
import ArmStage from "./ArmStage";

export default function Hero({ t }: { t: Content["hero"] }) {
  return (
    <section
      id="hero"
      className="relative flex min-h-[max(38rem,100svh)] flex-col overflow-hidden border-b border-line pt-16 lg:justify-center"
    >
      <div className="shell pointer-events-none relative z-10 pt-10 lg:pt-0">
        <h1 className="max-w-[13ch] text-[clamp(2.5rem,6.4vw,5.5rem)] leading-[1.02]">{t.headline}</h1>
        <p className="mt-6 max-w-[34rem] text-lg text-muted lg:text-xl">{t.intro}</p>
        <div className="pointer-events-auto mt-8 flex w-fit flex-wrap gap-3">
          <a href="#projects" className="btn btn-primary">{t.projects}</a>
          <a href={personalInfo.cv} download="Jason_Dhaki_CV.pdf" className="btn btn-quiet">
            <Download size={18} aria-hidden /> {t.cv}
          </a>
        </div>
      </div>
      <ArmStage hint={t.armHint} />
    </section>
  );
}
