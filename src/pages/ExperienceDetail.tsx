import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Calendar,
  Cpu,
  MapPin,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import Still from "../design/Still";

const box =
  "rounded-lg border border-lightgray dark:border-aurometalsaurus/30 bg-white/60 dark:bg-white/[0.03]";

export default function ExperienceDetail() {
  const { id } = useParams<{ id: string }>();
  const exp = portfolioData.experience.find((e) => e.id === id);

  if (!exp) {
    return (
      <div className="py-24 text-center space-y-6">
        <h1 className="text-3xl font-bold">Role not found</h1>
        <p className="opacity-70 max-w-md mx-auto">
          There is no role at this address.
        </p>
        <Link
          to="/career"
          className="min-h-11 inline-flex items-center gap-2 px-5 rounded-md bg-bronze text-white dark:text-blackolive font-semibold"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to career
        </Link>
      </div>
    );
  }

  const projects = (exp.projectIds ?? []).map((pid) =>
    portfolioData.projects.find((p) => p.id === pid)!,
  );

  return (
    <div className="py-12 space-y-12">
      <Link
        to="/career"
        className="min-h-11 inline-flex items-center gap-2 text-sm font-medium text-bronze hover:underline group"
      >
        <ArrowLeft
          className="w-4 h-4 transition-transform group-hover:-translate-x-1"
          aria-hidden="true"
        />
        Back to career
      </Link>

      <div className={`${box} overflow-hidden`}>
        <Still stageId="ai-security" at={0.715} />
        <div className="p-6 md:p-10 space-y-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <span className="flex items-center gap-1.5 text-bronze font-semibold">
              <Briefcase className="w-4 h-4" aria-hidden="true" /> {exp.company}
            </span>
            <span className="flex items-center gap-1.5 text-aurometalsaurus dark:text-quicksilver">
              <Calendar className="w-4 h-4" aria-hidden="true" /> {exp.duration}
            </span>
            <span className="flex items-center gap-1.5 text-aurometalsaurus dark:text-quicksilver">
              <MapPin className="w-4 h-4" aria-hidden="true" /> {exp.location}
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            {exp.role}
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-12">
          {exp.longDescription && (
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">The role</h2>
              <p className="text-base md:text-lg leading-relaxed text-blackolive/85 dark:text-isabelline/80">
                {exp.longDescription}
              </p>
            </section>
          )}

          {exp.contributions && exp.contributions.length > 0 && (
            <section className="space-y-5">
              <h2 className="text-2xl font-bold tracking-tight">
                What I built
              </h2>
              <ul className="space-y-3">
                {exp.contributions.map((c) => (
                  <li
                    key={c}
                    className="flex gap-3 text-[15px] md:text-base leading-relaxed text-blackolive/85 dark:text-isabelline/80"
                  >
                    <span
                      className="mt-[0.6em] w-1.5 h-1.5 rounded-full bg-bronze shrink-0"
                      aria-hidden="true"
                    />
                    {c}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {projects.length > 0 && (
            <section className="space-y-5">
              <h2 className="text-2xl font-bold tracking-tight">Projects</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {projects.map((p) => (
                  <li key={p.id}>
                    <Link
                      to={`/projects/${p.id}`}
                      className={`group block h-full p-5 ${box} hover:border-bronze/60 transition-colors`}
                    >
                      <span className="block font-semibold tracking-tight group-hover:text-bronze transition-colors">
                        {p.title}
                      </span>
                      <span className="block mt-1 mono text-xs text-aurometalsaurus dark:text-quicksilver">
                        {p.role}
                      </span>
                      <span className="block mt-2 text-sm leading-relaxed text-blackolive/75 dark:text-quicksilver">
                        {p.description}
                      </span>
                      <span className="mt-3 inline-flex items-center gap-1 text-sm text-bronze font-medium">
                        Details{" "}
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className={`p-6 ${box} space-y-4`}>
            <div className="flex items-center gap-2 text-bronze">
              <Cpu className="w-5 h-5" aria-hidden="true" />
              <h2 className="text-sm font-semibold">Skills and technologies</h2>
            </div>
            <ul className="flex flex-wrap gap-2">
              {exp.skills.map((skill) => (
                <li
                  key={skill}
                  className="mono text-xs px-2.5 py-1.5 rounded-md border border-lightgray dark:border-aurometalsaurus/30"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
