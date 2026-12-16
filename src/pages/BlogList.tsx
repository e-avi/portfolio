import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Clock, ChevronRight } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

const box =
  "rounded-lg border border-lightgray dark:border-aurometalsaurus/30 bg-white/60 dark:bg-white/[0.03]";

function Draft() {
  return (
    <span className="mono text-xs px-1.5 py-0.5 rounded border border-current/40 text-aurometalsaurus dark:text-quicksilver">
      Draft
    </span>
  );
}

export default function BlogList() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const blogs = portfolioData.blogs;
  const categories = ["All", ...new Set(blogs.map((b) => b.category))];
  const filteredBlogs =
    selectedCategory === "All"
      ? blogs
      : blogs.filter((b) => b.category === selectedCategory);
  const [featuredPost, ...remainingBlogs] = filteredBlogs;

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

      <div className="space-y-4 border-b border-lightgray dark:border-aurometalsaurus/25 pb-8">
        <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
          Writing
        </h1>
        <p className="text-lg text-blackolive/80 dark:text-quicksilver max-w-2xl leading-relaxed">
          Notes on AI governance, privacy and the tools I build with. These are
          drafts and will be published soon.
        </p>
      </div>

      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter by category"
      >
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            aria-pressed={selectedCategory === category}
            onClick={() => setSelectedCategory(category)}
            className={`min-h-10 px-4 rounded-md text-xs font-medium transition-colors border cursor-pointer ${
              selectedCategory === category
                ? "bg-bronze text-white dark:text-blackolive border-bronze"
                : "border-lightgray dark:border-aurometalsaurus/40 hover:border-bronze hover:text-bronze"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {featuredPost && (
        <div className="space-y-8">
          <article
            className={`group ${box} p-6 md:p-8 space-y-4 hover:border-bronze/60 transition-colors`}
          >
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="text-bronze font-semibold">
                {featuredPost.category}
              </span>
              <Draft />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight leading-tight group-hover:text-bronze transition-colors">
              <Link to={`/blogs/${featuredPost.id}`}>{featuredPost.title}</Link>
            </h2>
            <p className="text-[15px] leading-relaxed text-blackolive/80 dark:text-quicksilver max-w-2xl">
              {featuredPost.summary}
            </p>
            <div className="flex items-center justify-between pt-4 border-t border-lightgray dark:border-aurometalsaurus/25 text-sm">
              <span className="flex items-center gap-1.5 text-aurometalsaurus dark:text-quicksilver">
                <Clock className="w-4 h-4" aria-hidden="true" />{" "}
                {featuredPost.readTime}
              </span>
              <Link
                to={`/blogs/${featuredPost.id}`}
                className="min-h-11 inline-flex items-center gap-1 font-medium text-bronze hover:underline"
              >
                Read the draft{" "}
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          {remainingBlogs.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {remainingBlogs.map((post) => (
                <article
                  key={post.id}
                  className={`group ${box} p-6 flex flex-col gap-3 hover:border-bronze/60 transition-colors`}
                >
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="text-bronze font-semibold">
                      {post.category}
                    </span>
                    <Draft />
                    <span className="flex items-center gap-1 text-aurometalsaurus dark:text-quicksilver ml-auto">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />{" "}
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold tracking-tight leading-snug group-hover:text-bronze transition-colors">
                    <Link to={`/blogs/${post.id}`}>{post.title}</Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-blackolive/80 dark:text-quicksilver line-clamp-3">
                    {post.summary}
                  </p>
                  <ul className="mt-auto pt-2 flex flex-wrap gap-1.5">
                    {post.tags.slice(0, 3).map((tag) => (
                      <li
                        key={tag}
                        className="mono text-[11px] text-aurometalsaurus dark:text-quicksilver"
                      >
                        #{tag.toLowerCase().replace(/\s+/g, "-")}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/blogs/${post.id}`}
                    className="min-h-11 inline-flex items-center gap-1 text-sm font-medium text-bronze hover:underline self-start"
                  >
                    Read the draft{" "}
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
