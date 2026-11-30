import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { SiteFrame } from "@/components/site/SiteFrame";
import { getFeatures, getMethods, getPrograms } from "@/lib/content";
import type { Program } from "@/lib/defaults";

function isUnifiedStandard(title: string) {
  const value = title.toLowerCase();
  if (value.includes("pcm")) return false;
  return value.includes("pcb") || (/6/.test(value) && !value.includes("11") && !value.includes("12"));
}

export const metadata: Metadata = { title: "Academics" };

export default async function AcademicsPage() {
  const [programs, features, methods] = await Promise.all([getPrograms(), getFeatures(), getMethods()]);
  const unifiedPrograms = programs.filter((program) => isUnifiedStandard(program.title));
  const otherPrograms = programs.filter((program) => !isUnifiedStandard(program.title));
  const programCard = (program: Program) => (
    <article key={program.title} className="rounded-[1.6rem] bg-white p-6 text-plum">
      <p className="text-xs font-semibold uppercase tracking-wider text-orange">{program.board}</p>
      <h2 className="mt-2 text-2xl font-semibold">{program.title}</h2>
      <p className="mt-3 text-sm leading-6 text-slate-600">{program.blurb}</p>
      <ul className="mt-4 grid gap-1 text-sm text-plum">{program.subjects.map((subject) => <li key={subject}>• {subject}</li>)}</ul>
      <a className="btn-primary mt-5" href={program.enquire}>Enquire Now →</a>
    </article>
  );
  return (
    <SiteFrame>
      <PageHero eyebrow="GSEB & CBSE" title="Personal group tuition from Standard 6 to 12." text="English-medium teaching for school standards, and PCM or PCB science for Standards 11 and 12. These pages describe the institute. Nothing here is sold online." />
      <section className="bg-plum py-14 text-white">
        <div className="mx-auto grid max-w-6xl gap-4 px-4">
          {unifiedPrograms.length ? (
            <div className="rounded-[1.75rem] border border-white/15 bg-white/10 p-4 md:p-5">
              <div className="grid gap-4 md:grid-cols-2">{unifiedPrograms.map(programCard)}</div>
            </div>
          ) : null}
          {otherPrograms.length ? (
            <div className={`grid gap-4 ${otherPrograms.length > 1 ? "md:grid-cols-3" : ""}`}>{otherPrograms.map(programCard)}</div>
          ) : null}
        </div>
      </section>
      <section className="bg-white py-12">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl font-semibold text-plum">Teaching routine</h2>
          <ol className="mt-6 grid gap-3 md:grid-cols-2">
            {methods.map((step) => (
              <li key={step.step} className="rounded-3xl bg-ice p-5">
                <span className="text-sm font-semibold text-orange">{step.step}</span>
                <h3 className="mt-1 font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-3xl font-semibold text-plum">What stays constant</h2>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {features.map((feature) => (
            <article key={feature.title} className="card p-5">
              <h3 className="font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{feature.description}</p>
            </article>
          ))}
        </div>
      </section>
    </SiteFrame>
  );
}
