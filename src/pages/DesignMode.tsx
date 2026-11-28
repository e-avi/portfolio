import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowLeft,
  ArrowDown,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  Heart,
} from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function DesignMode() {
  const containerRef = useRef<HTMLDivElement>(null);
  const journeyRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({ target: containerRef });
  const blobA = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const blobB = useTransform(scrollYProgress, [0, 1], [0, 260]);
  const blobC = useTransform(scrollYProgress, [0, 1], [0, -120]);

  const { scrollYProgress: journeyProgress } = useScroll({
    target: journeyRef,
    offset: ["start center", "end center"],
  });
  const lineScale = useTransform(journeyProgress, [0, 1], [0, 1]);

  return (
    <div
      ref={containerRef}
      className="relative bg-nova-ink text-white font-sans overflow-x-hidden"
    >
      <Link
        to="/"
        className="fixed top-5 left-5 z-50 inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 hover:bg-white/20 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Exit Design Mode
      </Link>

      {/* INTRO */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        <motion.div
          style={{ y: blobA }}
          className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-nova-violet/40 blur-3xl animate-drift"
        />
        <motion.div
          style={{ y: blobB }}
          className="absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-nova-pink/35 blur-3xl animate-drift"
        />
        <motion.div
          style={{ y: blobC }}
          className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-nova-cyan/30 blur-3xl animate-drift"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 space-y-5 max-w-2xl"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full border border-white/20 text-white/70">
            <Sparkles className="w-3.5 h-3.5" /> Design Mode
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight bg-gradient-to-r from-nova-violet via-nova-pink to-nova-amber bg-clip-text text-transparent">
            {portfolioData.name}
          </h1>
          <p className="text-base sm:text-lg font-mono text-nova-cyan">
            {portfolioData.subtitle}
          </p>
          <p className="text-white/70 leading-relaxed">{portfolioData.bio}</p>
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="absolute bottom-10 text-white/50"
        >
          <ArrowDown className="w-5 h-5" />
        </motion.div>
      </section>

      {/* JOURNEY */}
      <div ref={journeyRef} className="relative px-6 py-28 max-w-3xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold mb-16 text-center">
          The Journey
        </h2>
        <div className="relative pl-8">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-white/10" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-nova-violet via-nova-pink to-nova-amber origin-top"
          />
          <div className="space-y-20">
            {portfolioData.experience.map((exp) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <span className="absolute -left-[33px] top-1.5 w-2.5 h-2.5 rounded-full bg-nova-pink" />
                <span className="text-xs font-mono text-nova-cyan">
                  {exp.duration}
                </span>
                <h3 className="text-xl font-semibold mt-1">{exp.role}</h3>
                <p className="text-sm font-mono text-white/60 mb-3">
                  {exp.company}
                </p>
                <ul className="space-y-1 text-sm text-white/70 leading-relaxed list-disc list-inside">
                  {exp.description.map((d, dIdx) => (
                    <li key={dIdx}>{d}</li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {exp.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-white/70"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* PASSIONS */}
      <section className="relative px-6 py-28 max-w-5xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-center">
          What I Love Building
        </h2>
        <p className="text-center text-white/60 max-w-xl mx-auto mb-16">
          <Heart className="inline w-4 h-4 text-nova-pink mr-1.5 -mt-0.5" />
          The tools and crafts I keep coming back to.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {portfolioData.skills.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (idx % 4) * 0.1 }}
              className="p-5 rounded-2xl bg-gradient-to-br from-white/10 to-white/0 border border-white/10 space-y-3"
            >
              <h3 className="text-sm font-mono uppercase tracking-wider text-nova-cyan">
                {cat.category}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {cat.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="text-xs font-mono px-2 py-1 rounded-full bg-white/10 text-white/80"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section className="relative px-6 py-28 max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold mb-16 text-center">
          Things I've Shipped
        </h2>
        <div className="space-y-14">
          {portfolioData.projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className={`max-w-lg ${
                idx % 2 === 0 ? "mr-auto text-left" : "ml-auto text-right"
              }`}
            >
              <h3 className="text-xl font-semibold">{project.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed mt-2">
                {project.description}
              </p>
              <div
                className={`flex flex-wrap gap-1.5 mt-3 ${
                  idx % 2 === 0 ? "" : "justify-end"
                }`}
              >
                {project.tags.slice(0, 4).map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-nova-cyan"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <Link
                to={`/projects/${project.id}`}
                className="inline-block mt-3 text-xs font-mono text-nova-pink hover:underline"
              >
                View details →
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CLOSING */}
      <section className="relative px-6 py-28 max-w-2xl mx-auto text-center space-y-6">
        <h2 className="text-3xl sm:text-4xl font-bold">
          Let's build something.
        </h2>
        <p className="text-white/70 leading-relaxed">{portfolioData.bio}</p>
        <div className="flex items-center justify-center gap-5 pt-2">
          <a
            href={portfolioData.socials.email}
            className="p-3 rounded-full bg-white/10 hover:bg-nova-pink/30 transition-colors"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
          <a
            href={portfolioData.socials.github}
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-full bg-white/10 hover:bg-nova-violet/30 transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href={portfolioData.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-3 rounded-full bg-white/10 hover:bg-nova-cyan/30 transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-white/50 hover:text-white pt-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to the normal site
        </Link>
      </section>
    </div>
  );
}
