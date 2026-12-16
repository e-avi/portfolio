import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, GraduationCap, Sparkles } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { eras, timeline } from "../data/timeline";

const card =
  "rounded-lg border border-lightgray dark:border-aurometalsaurus/30 bg-white/60 dark:bg-white/[0.03]";

export default function Career() {
  const exp = portfolioData.experience[0];
  const edu = portfolioData.education[0];
  return (
    <div className="py-12 space-y-14">
      <Link
        to="/"
        className="min-h-11 inline-flex items-center gap-2 text-sm font-medium text-bronze hover:underline group"
      >
        <ArrowLeft
          className="w-4 h-4 transition-transform group-hover:-translate-x-1"
          aria-hidden="true"
        />
        Back to home
      </Link>

      <header className="space-y-4">
        <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
          Career
        </h1>
        <p className="text-lg text-blackolive/80 dark:text-quicksilver max-w-2xl leading-relaxed">
          One role, one degree, and eight stages in how I grew as a software
          engineer: from a compiler in college to a product that keeps sensitive
          data out of AI.
        </p>
        <Link
          to="/design"
          className="min-h-11 inline-flex items-center gap-2 text-sm font-medium text-bronze hover:underline"
        >
          <Sparkles className="w-4 h-4" aria-hidden="true" /> See it animated in
          design mode
        </Link>
      </header>

      <section aria-labelledby="role" className="grid gap-3 md:grid-cols-2">
        <Link
          to={`/career/${exp.id}`}
          className={`group p-5 ${card} hover:border-bronze/60 transition-colors`}
        >
          <span className="mono text-xs text-aurometalsaurus dark:text-quicksilver">
            {exp.duration}
          </span>
          <h2
            id="role"
            className="mt-1.5 text-lg font-semibold tracking-tight group-hover:text-bronze transition-colors"
          >
            {exp.role}
          </h2>
          <p className="text-sm text-bronze font-medium">{exp.company}</p>
          <span className="mt-3 inline-flex items-center gap-1 text-sm text-bronze font-medium">
            Role details <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </span>
        </Link>
        <div className={`p-5 ${card} flex gap-3`}>
          <GraduationCap
            className="w-5 h-5 text-bronze shrink-0 mt-6"
            aria-hidden="true"
          />
          <div>
            <span className="mono text-xs text-aurometalsaurus dark:text-quicksilver">
              {edu.years}
            </span>
            <h2 className="mt-1.5 text-lg font-semibold tracking-tight">
              {edu.degree}
            </h2>
            <p className="text-sm text-blackolive/75 dark:text-quicksilver">
              {edu.school}, {edu.place}
            </p>
          </div>
        </div>
      </section>

      {eras.map((era) => (
        <section
          key={era.name}
          aria-labelledby={`era-${era.name}`}
          className="space-y-6"
        >
          <div className="flex items-center gap-4">
            <h2
              id={`era-${era.name}`}
              className="text-xl font-bold tracking-tight whitespace-nowrap"
            >
              {era.name},{" "}
              <span className="mono text-base font-normal text-aurometalsaurus dark:text-quicksilver">
                {era.years}
              </span>
            </h2>
            <span
              className="h-px flex-1 bg-lightgray dark:bg-aurometalsaurus/30"
              aria-hidden="true"
            />
          </div>
          <ol className="relative border-l border-lightgray dark:border-aurometalsaurus/30 ml-2 space-y-10">
            {timeline
              .filter((s) => s.era === era.name)
              .map((s) => (
                <li key={s.id} className="relative pl-7 sm:pl-9">
                  <span
                    className="absolute -left-[5px] top-2 w-[9px] h-[9px] rounded-full bg-bronze"
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="mono text-sm text-aurometalsaurus dark:text-quicksilver">
                      {s.n}
                    </span>
                    <h3 className="text-xl font-semibold tracking-tight">
                      {s.title}
                    </h3>
                    {s.years && (
                      <span className="mono text-xs text-aurometalsaurus dark:text-quicksilver">
                        {s.years}
                      </span>
                    )}
                  </div>
                  <div className="mt-3 space-y-2 max-w-2xl text-[15px] leading-relaxed text-blackolive/85 dark:text-isabelline/80">
                    {s.beats.map((b) => (
                      <p key={b}>{b}</p>
                    ))}
                  </div>
                  <ul
                    className="mt-4 flex flex-wrap gap-1.5"
                    aria-label="Tools"
                  >
                    {s.tools.map((t) => (
                      <li
                        key={t}
                        className="mono text-xs px-2 py-1 rounded-md border border-lightgray dark:border-aurometalsaurus/30 text-aurometalsaurus dark:text-quicksilver"
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                  {s.projectIds.length > 0 && (
                    <p className="mt-3 flex flex-wrap gap-x-4 text-sm">
                      {s.projectIds.map((id) => {
                        const pr = portfolioData.projects.find(
                          (p) => p.id === id,
                        )!;
                        return (
                          <Link
                            key={id}
                            to={`/projects/${id}`}
                            className="min-h-11 inline-flex items-center gap-1 text-bronze font-medium hover:underline"
                          >
                            {pr.title}{" "}
                            <ArrowRight
                              className="w-3.5 h-3.5"
                              aria-hidden="true"
                            />
                          </Link>
                        );
                      })}
                    </p>
                  )}
                </li>
              ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
