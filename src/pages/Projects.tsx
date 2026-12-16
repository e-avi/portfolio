import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { timeline } from "../data/timeline";
import Still from "../design/Still";

export default function Projects() {
  const [projectFilter, setProjectFilter] = useState<string>("All");

  const allTags = [
    "All",
    "Featured",
    ...new Set(portfolioData.projects.flatMap((p) => p.tags)),
  ];
  const filteredProjects = portfolioData.projects.filter((project) => {
    if (projectFilter === "All") return true;
    if (projectFilter === "Featured") return !!project.featured;
    return project.tags.includes(projectFilter);
  });

  return (
    <div className="py-12 space-y-12">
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

      <div className="flex flex-col gap-6 border-b border-lightgray dark:border-aurometalsaurus/25 pb-8">
        <div className="space-y-4">
          <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            Projects
          </h1>
          <p className="text-lg text-blackolive/80 dark:text-quicksilver max-w-2xl leading-relaxed">
            Seven projects from my first role: products I built alone, systems I
            built with a team, and features I added to products that already
            existed.
          </p>
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter projects"
        >
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              aria-pressed={projectFilter === tag}
              onClick={() => setProjectFilter(tag)}
              className={`min-h-10 px-3 rounded-md text-xs font-medium transition-colors border cursor-pointer ${
                projectFilter === tag
                  ? "bg-bronze text-white dark:text-blackolive border-bronze"
                  : "border-lightgray dark:border-aurometalsaurus/40 hover:border-bronze hover:text-bronze"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project) => {
          const stage = timeline.find((s) => s.id === project.stage)!;
          return (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="group rounded-lg border overflow-hidden flex flex-col transition-colors bg-white/60 dark:bg-white/[0.03] border-lightgray dark:border-aurometalsaurus/30 hover:border-bronze/60"
            >
              <Still
                stageId={project.stage}
                at={project.freeze}
                className="!aspect-[2/1] border-b border-lightgray dark:border-aurometalsaurus/30"
              />
              <div className="p-6 flex-1 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-3 mono text-xs text-aurometalsaurus dark:text-quicksilver">
                  <span>
                    Stage {stage.n} · {stage.title}
                  </span>
                  {project.featured && (
                    <span className="px-1.5 py-0.5 rounded border border-bronze/50 text-bronze">
                      Featured
                    </span>
                  )}
                </div>
                <h2 className="text-xl font-bold tracking-tight group-hover:text-bronze transition-colors">
                  {project.title}
                </h2>
                <p className="text-sm leading-relaxed text-blackolive/80 dark:text-quicksilver">
                  {project.description}
                </p>
                <div className="mt-auto pt-3 flex items-center justify-between gap-3">
                  <span className="mono text-[11px] text-aurometalsaurus dark:text-quicksilver truncate">
                    {project.tags.join(" · ")}
                  </span>
                  <span className="text-sm text-bronze font-medium inline-flex items-center gap-1 shrink-0">
                    Details{" "}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-16 opacity-60">
          <p>No projects use this tag.</p>
        </div>
      )}
    </div>
  );
}
