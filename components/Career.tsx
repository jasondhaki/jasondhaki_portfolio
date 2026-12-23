import type { Content } from "@/data/content";

export default function Career({ t }: { t: Content["career"] }) {
  return (
    <section id="career" className="section border-t border-line">
      <div className="shell">
        <h2 className="section-title">{t.title}</h2>
        <div className="mt-14 grid gap-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <h3 className="text-2xl">{t.experience}</h3>
            <ol className="mt-8 space-y-10">
              {t.jobs.map((job) => (
                <li key={job.title}>
                  <h4 className="text-xl font-semibold">{job.title}</h4>
                  <p className="mt-1 flex flex-wrap justify-between gap-x-6 text-periwinkle">
                    <span>{job.place}</span>
                    <span>{job.dates}</span>
                  </p>
                  <p className="mt-3 max-w-prose text-muted">{job.body}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="space-y-14 lg:col-span-5">
            <div>
              <h3 className="text-2xl">{t.education}</h3>
              <h4 className="mt-8 text-xl font-semibold">{t.school.title}</h4>
              <p className="mt-1 text-periwinkle">{t.school.place}</p>
              <p className="text-periwinkle">{t.school.dates}</p>
              <p className="mt-3 text-lg">{t.school.body}</p>
              <p className="mt-3 text-muted">{t.schoolNotes.join(", ")}.</p>
            </div>
            <div>
              <h3 className="text-2xl">{t.awards}</h3>
              <dl className="mt-6 divide-y divide-line border-y border-line">
                {t.credentials.map((c) => (
                  <div key={c.title} className="flex flex-wrap justify-between gap-x-6 py-3">
                    <dt className="font-semibold">{c.title}</dt>
                    <dd className="text-muted">{c.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
