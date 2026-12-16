import { useParams, Link } from "react-router-dom";
import {
  Github,
  ExternalLink,
  ArrowLeft,
  CheckCircle2,
  Cpu,
  BarChart3,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { timeline } from "../data/timeline";
import Still from "../design/Still";

const box =
  "rounded-lg border border-lightgray dark:border-aurometalsaurus/30 bg-white/60 dark:bg-white/[0.03]";

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const project = portfolioData.projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="py-24 text-center space-y-6">
        <h1 className="text-3xl font-bold">Project not found</h1>
        <p className="opacity-70 max-w-md mx-auto">
          There is no project at this address.
        </p>
        <Link
          to="/projects"
          className="min-h-11 inline-flex items-center gap-2 px-5 rounded-md bg-bronze text-white dark:text-blackolive font-semibold"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to projects
        </Link>
      </div>
    );
  }

  const stage = timeline.find((s) => s.id === project.stage)!;

  return (
    <div className="py-12 space-y-12">
      <Link
        to="/projects"
        className="min-h-11 inline-flex items-center gap-2 text-sm font-medium text-bronze hover:underline group"
      >
        <ArrowLeft
          className="w-4 h-4 transition-transform group-hover:-translate-x-1"
          aria-hidden="true"
        />
        Back to projects
      </Link>

      <div className={`${box} overflow-hidden`}>
        <Still stageId={project.stage} at={project.freeze} />
        <div className="p-6 md:p-10 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {project.featured && (
              <span className="text-xs font-semibold px-2.5 py-1 rounded-md border border-bronze/50 text-bronze">
                Featured
              </span>
            )}
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="mono text-xs px-2.5 py-1 rounded-md border border-lightgray dark:border-aurometalsaurus/30"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            {project.title}
          </h1>
          <p className="mono text-sm text-aurometalsaurus dark:text-quicksilver">
            {project.role}
          </p>
          <p className="text-lg md:text-xl leading-relaxed text-blackolive/85 dark:text-isabelline/80 max-w-3xl">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-3 pt-4 border-t border-lightgray dark:border-aurometalsaurus/25">
            <Link
              to={`/design#${stage.id}`}
              className="min-h-11 inline-flex items-center gap-2 px-4 rounded-md border border-lightgray dark:border-aurometalsaurus/40 text-sm font-medium hover:border-bronze hover:text-bronze transition-colors"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" /> Stage{" "}
              {stage.n} in design mode
            </Link>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="min-h-11 inline-flex items-center gap-2 px-4 rounded-md border border-lightgray dark:border-aurometalsaurus/40 text-sm font-medium hover:border-bronze hover:text-bronze transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" /> Code
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="min-h-11 inline-flex items-center gap-2 px-4 rounded-md bg-bronze text-white dark:text-blackolive text-sm font-semibold"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" /> Live
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-12">
          {project.longDescription && (
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">Overview</h2>
              <p className="text-base md:text-lg leading-relaxed text-blackolive/85 dark:text-isabelline/80">
                {project.longDescription}
              </p>
            </section>
          )}

          {project.keyFeatures && project.keyFeatures.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight">
                What it does
              </h2>
              <ul className="space-y-3">
                {project.keyFeatures.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-3 text-[15px] leading-relaxed text-blackolive/85 dark:text-isabelline/80"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-bronze shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    {feat}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.challengesAndSolutions &&
            project.challengesAndSolutions.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight">
                  Problems and how they were solved
                </h2>
                <div className="space-y-3">
                  {project.challengesAndSolutions.map((item) => (
                    <div
                      key={item.challenge}
                      className={`${box} p-5 space-y-2`}
                    >
                      <p className="font-semibold leading-relaxed">
                        {item.challenge}
                      </p>
                      <p className="text-[15px] leading-relaxed text-blackolive/80 dark:text-isabelline/75">
                        {item.solution}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
        </div>

        <aside className="lg:col-span-4 space-y-6">
          {project.techStackDetails && project.techStackDetails.length > 0 && (
            <div className={`p-6 ${box} space-y-4`}>
              <div className="flex items-center gap-2 text-bronze">
                <Cpu className="w-5 h-5" aria-hidden="true" />
                <h2 className="text-sm font-semibold">Technologies</h2>
              </div>
              <ul className="space-y-2">
                {project.techStackDetails.map((tech) => (
                  <li key={tech} className="text-sm flex items-start gap-2.5">
                    <span
                      className="mt-[0.55em] w-1.5 h-1.5 rounded-full bg-bronze shrink-0"
                      aria-hidden="true"
                    />
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.impactOrMetrics && project.impactOrMetrics.length > 0 && (
            <div className={`p-6 ${box} space-y-4`}>
              <div className="flex items-center gap-2 text-bronze">
                <BarChart3 className="w-5 h-5" aria-hidden="true" />
                <h2 className="text-sm font-semibold">In numbers</h2>
              </div>
              <ul className="space-y-3">
                {project.impactOrMetrics.map((metric) => (
                  <li
                    key={metric}
                    className="text-sm leading-relaxed flex items-start gap-2.5"
                  >
                    <span
                      className="mt-[0.55em] w-1.5 h-1.5 rounded-full bg-bronze shrink-0"
                      aria-hidden="true"
                    />
                    {metric}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
