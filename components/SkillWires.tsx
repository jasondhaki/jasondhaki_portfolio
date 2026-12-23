"use client";

import { useState } from "react";
import type { Content, Lang } from "@/data/content";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

const ROW = 46;
const HEIGHT = skills.length * ROW;
const skillY = (i: number) => (i + 0.5) * ROW;
const projectY = (i: number) => ((i + 0.5) * HEIGHT) / projects.length;

const wires = projects.flatMap((project, p) =>
  project.skills.map((id) => {
    const from = skillY(skills.findIndex((s) => s.id === id));
    const to = projectY(p);
    return { skill: id as string, project: project.id, d: `M0 ${from}C55 ${from} 45 ${to} 100 ${to}` };
  }),
);

type Pick = { side: "skill" | "project"; id: string } | null;

/** Skills on the left, projects on the right, and a wire wherever one uses the other. */
export default function SkillWires({ t, lang }: { t: Content["skills"]; lang: Lang }) {
  const [picked, setPicked] = useState<Pick>(null);
  const [hovered, setHovered] = useState<Pick>(null);
  const active = hovered ?? picked;

  const isLive = (w: (typeof wires)[number]) => active !== null && w[active.side] === active.id;
  const live = wires.filter(isLive);
  const lit = (side: "skill" | "project", id: string) =>
    (active?.side === side && active.id === id) || live.some((w) => w[side] === id);

  let status = t.idle;
  if (active) {
    const count = wires.filter((w) => w[active.side] === active.id).length;
    const name =
      active.side === "skill"
        ? skills.find((s) => s.id === active.id)!.label
        : projects.find((p) => p.id === active.id)!.short[lang];
    const template = active.side === "project" ? t.project : count === 1 ? t.one : t.many;
    status = template.replace("{name}", name).replace("{count}", String(count));
  }

  const terminal = (side: "skill" | "project", id: string, label: string) => {
    const on = lit(side, id);
    const isPicked = picked?.side === side && picked.id === id;
    return (
      <button
        type="button"
        aria-pressed={isPicked}
        onClick={() => {
          setHovered(null); // so a keyboard pick wins over a parked mouse
          setPicked(isPicked ? null : { side, id });
        }}
        // Touch fires a synthetic hover that would stick after the tap.
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered({ side, id })}
        onPointerLeave={() => setHovered(null)}
        className={`flex h-full w-full cursor-pointer items-center gap-2.5 text-sm transition-colors sm:text-base ${
          side === "skill" ? "justify-end text-right" : "text-left"
        } ${on ? "text-lime" : active ? "text-muted" : "text-ink"} ${isPicked ? "font-semibold" : ""}`}
      >
        {side === "project" && <span aria-hidden className={`size-2.5 shrink-0 ${on ? "bg-lime" : "bg-indigo"}`} />}
        {label}
        {side === "skill" && <span aria-hidden className={`size-2.5 shrink-0 ${on ? "bg-lime" : "bg-indigo"}`} />}
      </button>
    );
  };

  return (
    <div className="mt-10">
      <p aria-live="polite" className="min-h-14 text-lg font-semibold sm:min-h-8">{status}</p>
      <div
        className="mt-6 grid grid-cols-[auto_minmax(3rem,1fr)_auto] sm:grid-cols-[11rem_1fr_11rem]"
        style={{ height: HEIGHT }}
      >
        <ul aria-label={t.skillsLabel} className="flex flex-col">
          {skills.map((s) => (
            <li key={s.id} className="flex-1">{terminal("skill", s.id, s.label)}</li>
          ))}
        </ul>
        <svg aria-hidden viewBox={`0 0 100 ${HEIGHT}`} preserveAspectRatio="none" className="h-full w-full" fill="none">
          {/* Live wires are drawn last so they sit on top. */}
          {[...wires.filter((w) => !isLive(w)), ...live].map((w) => (
            <path
              key={`${w.skill}-${w.project}`}
              d={w.d}
              vectorEffect="non-scaling-stroke"
              className="transition-[stroke,opacity]"
              stroke={isLive(w) ? "var(--color-lime)" : "var(--color-indigo)"}
              strokeWidth={isLive(w) ? 2.5 : 1.5}
              opacity={isLive(w) ? 1 : active ? 0.2 : 0.65}
            />
          ))}
        </svg>
        <ul aria-label={t.projectsLabel} className="flex flex-col">
          {projects.map((p) => (
            <li key={p.id} className="flex-1">{terminal("project", p.id, p.short[lang])}</li>
          ))}
        </ul>
      </div>
      <p className="mt-10 max-w-prose text-muted">
        <span className="font-semibold text-ink">{t.alsoTitle}</span> {t.also}
      </p>
    </div>
  );
}
