import type { Content } from "@/data/content";

export default function About({ t }: { t: Content["about"] }) {
  return (
    <section id="bio" className="section">
      <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-14">
        <h2 className="section-title lg:col-span-4">{t.title}</h2>
        <div className="max-w-prose space-y-6 text-lg lg:col-span-8">
          <p className="font-display text-2xl font-semibold leading-snug lg:text-3xl">{t.lead}</p>
          <p className="text-muted">{t.body}</p>
          <p>{t.now}</p>
        </div>
      </div>
    </section>
  );
}
