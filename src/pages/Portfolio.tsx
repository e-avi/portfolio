import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  ChevronRight,
  Send,
  Briefcase,
  Folder,
  Code,
  BookOpen,
  Sparkles,
  GraduationCap,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { timeline } from "../data/timeline";

const stageNo = (id: string) => timeline.find((s) => s.id === id)?.n ?? "";
const email = portfolioData.socials.email.replace("mailto:", "");

const pill =
  "min-h-11 inline-flex items-center gap-2 text-sm font-medium px-4 rounded-md border border-lightgray dark:border-aurometalsaurus/40 hover:border-bronze hover:text-bronze transition-colors";
const card =
  "rounded-lg border border-lightgray dark:border-aurometalsaurus/30 bg-white/60 dark:bg-white/[0.03]";
const h2 = "text-2xl font-bold tracking-tight";

export default function Portfolio() {
  const [projectFilter, setProjectFilter] = useState<string>("All");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [opened, setOpened] = useState(false);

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

  // No backend: the form opens the visitor's email app with the message filled in.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Hello from ${formData.name}`;
    const body = `${formData.message}\n\n${formData.name}\n${formData.email}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  const exp = portfolioData.experience[0];
  const edu = portfolioData.education[0];

  return (
    <div className="py-12 sm:py-16 space-y-20">
      {/* HERO */}
      <section id="hero" className="space-y-8">
        <div>
          <h1
            className="font-display text-[44px] sm:text-[64px] font-extrabold tracking-[-0.035em] leading-[0.95]"
            style={{ fontStretch: "112%" }}
          >
            {portfolioData.name}
          </h1>
          <p className="mt-4 mono text-sm sm:text-base text-bronze font-medium">
            {portfolioData.subtitle}
          </p>
        </div>

        <p className="text-lg sm:text-xl leading-relaxed text-blackolive/80 dark:text-isabelline/75 max-w-2xl">
          {portfolioData.bio}
        </p>

        <ul className="grid sm:grid-cols-2 gap-3">
          <li>
            <Link
              to="/projects/securepledge"
              className={`group block h-full p-5 ${card} hover:border-bronze/60 transition-colors`}
            >
              <span className="block font-display text-2xl font-bold tracking-tight">
                SecurePledge
              </span>
              <span className="block mt-2 text-sm leading-relaxed text-blackolive/75 dark:text-quicksilver">
                A product suite that keeps sensitive data out of AI tools. I am
                its primary developer.
              </span>
              <span className="mt-3 inline-flex items-center gap-1 text-sm text-bronze font-medium">
                See the product{" "}
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </Link>
          </li>
          <li>
            <Link
              to="/projects/queue-management"
              className={`group block h-full p-5 ${card} hover:border-bronze/60 transition-colors`}
            >
              <span className="block font-display text-2xl font-bold tracking-tight">
                20,000+ branches
              </span>
              <span className="block mt-2 text-sm leading-relaxed text-blackolive/75 dark:text-quicksilver">
                A queue system for India's largest bank, built from scratch in a
                team of 6–7. It handles 500,000+ daily footfall.
              </span>
              <span className="mt-3 inline-flex items-center gap-1 text-sm text-bronze font-medium">
                See the system{" "}
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </Link>
          </li>
        </ul>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/design"
            className="min-h-11 inline-flex items-center gap-2 text-sm font-semibold px-4 rounded-md bg-blackolive text-isabelline dark:bg-isabelline dark:text-blackolive hover:opacity-90 transition-opacity"
          >
            <Sparkles
              className="w-4 h-4 text-amber dark:text-[#C98A1B]"
              aria-hidden="true"
            />{" "}
            Design mode: my timeline
          </Link>
          <a href="#contact" className={pill}>
            Get in touch
          </a>
          <a
            href={portfolioData.socials.github}
            target="_blank"
            rel="noreferrer"
            className={pill}
          >
            <Github className="w-4 h-4" aria-hidden="true" /> GitHub
          </a>
          <a
            href={portfolioData.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className={pill}
          >
            <Linkedin className="w-4 h-4" aria-hidden="true" /> LinkedIn
          </a>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section
        id="projects"
        className="border-t border-lightgray dark:border-aurometalsaurus/25 pt-12 space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Folder className="w-5 h-5 text-bronze" aria-hidden="true" />
            <h2 className={h2}>Selected work</h2>
          </div>
          <div
            className="flex flex-wrap gap-1.5"
            role="group"
            aria-label="Filter projects"
          >
            {allTags.slice(0, 5).map((tag) => (
              <button
                key={tag}
                type="button"
                aria-pressed={projectFilter === tag}
                onClick={() => setProjectFilter(tag)}
                className={`min-h-9 px-3 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  projectFilter === tag
                    ? "bg-bronze text-white dark:text-blackolive"
                    : "border border-lightgray dark:border-aurometalsaurus/40 text-aurometalsaurus dark:text-quicksilver hover:border-bronze hover:text-bronze"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredProjects.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className={`group p-5 ${card} flex flex-col justify-between gap-4 hover:border-bronze/60 transition-colors`}
            >
              <div className="space-y-2">
                <div className="flex items-baseline gap-2.5">
                  <span className="mono text-xs text-aurometalsaurus dark:text-quicksilver">
                    {stageNo(project.stage)}
                  </span>
                  <h3 className="font-semibold text-lg tracking-tight group-hover:text-bronze transition-colors">
                    {project.title}
                  </h3>
                </div>
                <p className="text-sm text-blackolive/80 dark:text-quicksilver leading-relaxed">
                  {project.description}
                </p>
              </div>
              <div className="flex items-center justify-between gap-3 pt-3 border-t border-lightgray/70 dark:border-aurometalsaurus/20">
                <span className="mono text-[11px] text-aurometalsaurus dark:text-quicksilver truncate">
                  {project.tags.slice(0, 3).join(" · ")}
                </span>
                <span className="text-sm text-bronze font-medium inline-flex items-center gap-1 shrink-0">
                  Details{" "}
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <Link
          to="/projects"
          className="min-h-11 inline-flex items-center gap-1.5 text-sm font-medium text-bronze hover:underline"
        >
          All projects <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        className="border-t border-lightgray dark:border-aurometalsaurus/25 pt-12 space-y-6"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-bronze" aria-hidden="true" />
            <h2 className={h2}>Experience</h2>
          </div>
          <Link
            to="/career"
            className="min-h-11 inline-flex items-center gap-1 text-sm font-medium text-bronze hover:underline"
          >
            Career timeline{" "}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className={`p-5 sm:p-6 ${card} space-y-4`}>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <div>
              <h3 className="text-lg font-semibold tracking-tight">
                {exp.role}
              </h3>
              <p className="text-sm text-bronze font-medium">{exp.company}</p>
            </div>
            <span className="mono text-xs text-aurometalsaurus dark:text-quicksilver shrink-0">
              {exp.duration} · {exp.location}
            </span>
          </div>
          <ul className="space-y-2 text-[15px] leading-relaxed text-blackolive/80 dark:text-quicksilver">
            {exp.description.map((d) => (
              <li key={d} className="flex gap-3">
                <span
                  className="mt-[0.6em] w-1.5 h-1.5 rounded-full bg-bronze shrink-0"
                  aria-hidden="true"
                />
                {d}
              </li>
            ))}
          </ul>
          <Link
            to={`/career/${exp.id}`}
            className="min-h-11 inline-flex items-center gap-1 text-sm font-medium text-bronze hover:underline"
          >
            Role details <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className={`p-5 sm:p-6 ${card} flex gap-4`}>
          <GraduationCap
            className="w-5 h-5 text-bronze shrink-0 mt-0.5"
            aria-hidden="true"
          />
          <div className="flex-1 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <div>
              <h3 className="font-semibold tracking-tight">{edu.degree}</h3>
              <p className="text-sm text-blackolive/75 dark:text-quicksilver">
                {edu.school}, {edu.place}
              </p>
            </div>
            <span className="mono text-xs text-aurometalsaurus dark:text-quicksilver shrink-0">
              {edu.years}
            </span>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="border-t border-lightgray dark:border-aurometalsaurus/25 pt-12 space-y-6"
      >
        <div className="flex items-center gap-2">
          <Code className="w-5 h-5 text-bronze" aria-hidden="true" />
          <h2 className={h2}>Technical toolkit</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
          {portfolioData.skills.map((cat) => (
            <div key={cat.category} className="space-y-2.5">
              <h3 className="text-sm font-semibold text-aurometalsaurus dark:text-quicksilver">
                {cat.category}
              </h3>
              <ul className="flex flex-wrap gap-1.5">
                {cat.skills.map((skill) => (
                  <li
                    key={skill}
                    className="mono text-xs px-2.5 py-1.5 rounded-md border border-lightgray dark:border-aurometalsaurus/30 text-blackolive/85 dark:text-isabelline/85"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* WRITING */}
      <section
        id="blogs"
        className="border-t border-lightgray dark:border-aurometalsaurus/25 pt-12 space-y-6"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-bronze" aria-hidden="true" />
            <h2 className={h2}>Writing</h2>
          </div>
          <Link
            to="/blogs"
            className="min-h-11 inline-flex items-center gap-1 text-sm font-medium text-bronze hover:underline"
          >
            All drafts <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="space-y-3">
          {portfolioData.blogs.map((post) => (
            <Link
              key={post.id}
              to={`/blogs/${post.id}`}
              className={`group block p-5 ${card} hover:border-bronze/60 transition-colors`}
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 mb-1.5">
                <h3 className="font-semibold text-base group-hover:text-bronze transition-colors">
                  {post.title}
                </h3>
                <span className="mono text-xs text-aurometalsaurus dark:text-quicksilver shrink-0">
                  <span className="px-1.5 py-0.5 rounded border border-current/40 mr-2">
                    {post.status}
                  </span>
                  {post.readTime}
                </span>
              </div>
              <p className="text-sm text-blackolive/75 dark:text-quicksilver line-clamp-2 leading-relaxed">
                {post.summary}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="border-t border-lightgray dark:border-aurometalsaurus/25 pt-12 space-y-8"
      >
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Mail className="w-5 h-5 text-bronze" aria-hidden="true" />
            <h2 className={h2}>Get in touch</h2>
          </div>
          <p className="text-[15px] text-blackolive/80 dark:text-quicksilver max-w-xl leading-relaxed">
            Open to conversations about software engineering, AI security and AI
            governance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <dl
            className={`md:col-span-5 self-start p-5 ${card} space-y-4 text-sm`}
          >
            <div>
              <dt className="text-xs text-aurometalsaurus dark:text-quicksilver mb-1">
                Email
              </dt>
              <dd>
                <a
                  href={portfolioData.socials.email}
                  className="font-medium hover:text-bronze transition-colors break-all"
                >
                  {email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-aurometalsaurus dark:text-quicksilver mb-1">
                Location
              </dt>
              <dd>{portfolioData.location}</dd>
            </div>
          </dl>

          <form
            onSubmit={handleSubmit}
            className="md:col-span-7 space-y-3"
            aria-describedby="form-note"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block">
                <span className="sr-only">Name</span>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full min-h-11 px-3 text-sm rounded-md border border-lightgray dark:border-aurometalsaurus/40 bg-transparent placeholder:text-aurometalsaurus focus:outline-none focus:border-bronze"
                />
              </label>
              <label className="block">
                <span className="sr-only">Your email</span>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Your email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full min-h-11 px-3 text-sm rounded-md border border-lightgray dark:border-aurometalsaurus/40 bg-transparent placeholder:text-aurometalsaurus focus:outline-none focus:border-bronze"
                />
              </label>
            </div>
            <label className="block">
              <span className="sr-only">Message</span>
              <textarea
                rows={4}
                required
                placeholder="Message"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                className="w-full px-3 py-2.5 text-sm rounded-md border border-lightgray dark:border-aurometalsaurus/40 bg-transparent placeholder:text-aurometalsaurus focus:outline-none focus:border-bronze resize-none"
              />
            </label>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="min-h-11 px-4 text-sm rounded-md bg-bronze text-white dark:text-blackolive font-semibold hover:opacity-90 transition-opacity inline-flex items-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" /> Open in your
                email app
              </button>
              <p
                id="form-note"
                className="text-xs text-aurometalsaurus dark:text-quicksilver"
                aria-live="polite"
              >
                {opened
                  ? "Your email app should now be open with this message filled in."
                  : "Opens your email app with the message filled in."}
              </p>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
