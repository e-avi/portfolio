import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Clock, BookOpen, Tag } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

// **bold**, `code` and [text](url) inside a line of prose
const inline = (text: string) =>
  text
    .split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g)
    .map((chunk, i) => {
      if (chunk.startsWith("**"))
        return <strong key={i}>{chunk.slice(2, -2)}</strong>;
      if (chunk.startsWith("`"))
        return (
          <code
            key={i}
            className="font-mono text-[0.9em] px-1 rounded bg-lightgray/50 dark:bg-aurometalsaurus/25"
          >
            {chunk.slice(1, -1)}
          </code>
        );
      const link = chunk.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (link)
        return (
          <a
            key={i}
            href={link[2]}
            target="_blank"
            rel="noreferrer"
            className="text-bronze underline underline-offset-2"
          >
            {link[1]}
          </a>
        );
      return chunk;
    });

export default function BlogDetail() {
  const { id } = useParams<{ id: string }>();
  const blog = portfolioData.blogs.find((b) => b.id === id);

  // Search engines and link previews read the title and description of the open post.
  useEffect(() => {
    if (!blog) return;
    const meta = document.querySelector('meta[name="description"]');
    const title = document.title;
    const description = meta?.getAttribute("content") ?? "";
    document.title = `${blog.title} | ${portfolioData.name}`;
    meta?.setAttribute("content", blog.summary);
    return () => {
      document.title = title;
      meta?.setAttribute("content", description);
    };
  }, [blog]);

  if (!blog) {
    return (
      <div className="py-24 text-center space-y-6">
        <h1 className="text-3xl font-bold">Post not found</h1>
        <p className="opacity-70 max-w-md mx-auto">
          There is no post at this address.
        </p>
        <Link
          to="/blogs"
          className="min-h-11 inline-flex items-center gap-2 px-5 rounded-md bg-bronze text-white dark:text-blackolive font-semibold"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to writing
        </Link>
      </div>
    );
  }

  // Find related articles (same category or general recommendations, excluding current article)
  const relatedBlogs = portfolioData.blogs
    .filter((b) => b.id !== blog.id)
    .slice(0, 2);

  // Custom rendering logic for basic Markdown styling
  const renderMarkdown = (text: string) => {
    const parts = text.split(/```/g);
    return parts.map((part, index) => {
      // Odd indices are inside code blocks
      if (index % 2 === 1) {
        const lines = part.split("\n");
        const language = lines[0].trim();
        const code = lines.slice(1).join("\n").trim();
        return (
          <div
            key={index}
            className="my-6 border border-quicksilver/20 dark:border-aurometalsaurus/20 rounded-none overflow-hidden"
          >
            <div className="bg-lightgray/10 dark:bg-black/35 px-4 py-2 border-b border-quicksilver/20 dark:border-aurometalsaurus/15 flex items-center justify-between text-xs font-mono">
              <span className="text-bronze font-semibold">
                {language || "code"}
              </span>
              <button
                onClick={() => navigator.clipboard.writeText(code)}
                className="hover:text-bronze active:scale-95 transition-all cursor-pointer font-bold bg-transparent border-none outline-none"
              >
                Copy
              </button>
            </div>
            <pre className="p-4 bg-lightgray/5 dark:bg-black/20 text-xs md:text-sm font-mono overflow-x-auto text-left leading-relaxed">
              <code>{code}</code>
            </pre>
          </div>
        );
      }

      // Even indices are prose
      return part.split("\n\n").map((para, pIdx) => {
        const trimmed = para.trim();
        if (!trimmed) return null;

        // Check for Headers
        if (trimmed.startsWith("###")) {
          return (
            <h3
              key={`${index}-${pIdx}`}
              className="text-xl md:text-2xl font-bold tracking-tight mt-8 mb-4 text-left"
            >
              {inline(trimmed.replace(/^###\s+/, ""))}
            </h3>
          );
        }

        if (trimmed.startsWith("##")) {
          return (
            <h2
              key={`${index}-${pIdx}`}
              className="text-2xl md:text-3xl font-bold tracking-tight mt-10 mb-4 text-left"
            >
              {inline(trimmed.replace(/^##\s+/, ""))}
            </h2>
          );
        }

        // Bullet Lists
        if (trimmed.startsWith("* ") || trimmed.startsWith("- ")) {
          // split on newlines that start with bullet indicators
          const items = trimmed.split(/\n[\*\-]\s+/);
          return (
            <ul
              key={`${index}-${pIdx}`}
              className="list-disc pl-6 space-y-2 my-6 text-left leading-relaxed"
            >
              {items.map((item, iIdx) => (
                <li key={iIdx} className="text-sm md:text-base opacity-90">
                  {inline(item.replace(/^[\*\-]\s+/, ""))}
                </li>
              ))}
            </ul>
          );
        }

        // Numbered Lists
        if (/^\d+\./.test(trimmed)) {
          const items = trimmed.split(/\n\d+\.\s+/);
          return (
            <ol
              key={`${index}-${pIdx}`}
              className="list-decimal pl-6 space-y-2 my-6 text-left leading-relaxed"
            >
              {items.map((item, iIdx) => (
                <li key={iIdx} className="text-sm md:text-base opacity-90">
                  {inline(item.replace(/^\d+\.\s+/, ""))}
                </li>
              ))}
            </ol>
          );
        }

        // Standard Paragraphs with inline Bold format parser (**text**)
        return (
          <p
            key={`${index}-${pIdx}`}
            className="text-sm md:text-base leading-relaxed opacity-90 my-4 text-left whitespace-pre-wrap"
          >
            {inline(trimmed)}
          </p>
        );
      });
    });
  };

  return (
    <div className="py-12 space-y-8">
      {/* Navigation Link back */}
      <Link
        to="/blogs"
        className="min-h-11 inline-flex items-center gap-2 text-sm font-medium text-bronze hover:underline group"
      >
        <ArrowLeft
          className="w-4 h-4 transition-transform group-hover:-translate-x-1"
          aria-hidden="true"
        />
        Back to writing
      </Link>

      {/* Dynamic Header Block with Visual Panel */}
      <div className="rounded-lg border border-lightgray dark:border-aurometalsaurus/30 overflow-hidden">
        <div className="p-6 md:p-10 space-y-4">
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
            <span className="text-bronze font-semibold">{blog.category}</span>
            <span className="px-1.5 py-0.5 rounded border border-current/40 opacity-80">
              {blog.status}, not yet published
            </span>
            <span className="flex items-center gap-1.5 opacity-70">
              <Clock className="w-3.5 h-3.5" /> {blog.readTime}
            </span>
          </div>

          <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight leading-tight">
            {blog.title}
          </h1>

          {blog.links && (
            <p className="text-sm">
              Also published on{" "}
              {blog.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mr-3 text-bronze underline underline-offset-2"
                >
                  {link.label}
                </a>
              ))}
            </p>
          )}

          <div className="flex flex-wrap gap-2 pt-2">
            {blog.tags.map((tag, idx) => (
              <span
                key={idx}
                className="text-xs font-mono px-3 py-1 rounded-none border border-quicksilver/35 dark:border-aurometalsaurus/20 bg-lightgray/10 dark:bg-blackolive/40 flex items-center gap-1 text-bronze"
              >
                <Tag className="w-3 h-3 text-bronze" /> {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-4">
        {/* Main Article Content */}
        <div className="lg:col-span-8 space-y-6 prose dark:prose-invert max-w-none">
          {renderMarkdown(blog.content)}
        </div>

        {/* Related Articles Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          {relatedBlogs.length > 0 && (
            <div className="p-6 border border-quicksilver/30 dark:border-aurometalsaurus/15 bg-white/5 space-y-6">
              <div className="flex items-center gap-2 pb-3 border-b border-dashed border-aurometalsaurus/20 text-bronze">
                <BookOpen className="w-5 h-5" />
                <h3 className="text-sm font-semibold">More drafts</h3>
              </div>
              <div className="space-y-6">
                {relatedBlogs.map((post) => (
                  <div key={post.id} className="space-y-2 group">
                    <span className="text-xs text-bronze font-semibold">
                      {post.category}
                    </span>
                    <h4 className="text-base font-bold leading-snug group-hover:text-bronze transition-colors">
                      <Link to={`/blogs/${post.id}`}>{post.title}</Link>
                    </h4>
                    <p className="text-xs opacity-75 line-clamp-2 leading-relaxed">
                      {post.summary}
                    </p>
                    <Link
                      to={`/blogs/${post.id}`}
                      className="min-h-11 text-sm font-medium text-bronze hover:underline inline-flex items-center"
                    >
                      Read the draft
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
