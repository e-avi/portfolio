import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Sun, Moon, Menu, X, Mail, Sparkles } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

interface LayoutProps {
  children: React.ReactNode;
}

const NAV = [
  { to: "/", label: "Home", match: (p: string) => p === "/" },
  {
    to: "/career",
    label: "Career",
    match: (p: string) => p.startsWith("/career"),
  },
  {
    to: "/projects",
    label: "Projects",
    match: (p: string) => p.startsWith("/projects"),
  },
  {
    to: "/blogs",
    label: "Writing",
    match: (p: string) => p.startsWith("/blogs"),
  },
];

export default function Layout({ children }: LayoutProps) {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const location = useLocation();

  // Handle system dark mode setting or stored preference
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setDarkMode(savedTheme === "dark");
    } else {
      setDarkMode(window.matchMedia("(prefers-color-scheme: dark)").matches);
    }
  }, []);

  // Synchronize darkMode state with html class
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  // Close the menu on navigation; scroll to the hash anchor or the top of the page
  useEffect(() => {
    setMobileMenuOpen(false);
    if (location.hash) {
      const element = document.getElementById(location.hash.slice(1));
      if (element) {
        const timer = setTimeout(
          () => element.scrollIntoView({ behavior: "smooth" }),
          100,
        );
        return () => clearTimeout(timer);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  const toggleTheme = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem("theme", newMode ? "dark" : "light");
  };

  const themeButton = (
    <button
      type="button"
      onClick={toggleTheme}
      className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-md text-aurometalsaurus dark:text-quicksilver hover:text-blackolive dark:hover:text-isabelline transition-colors"
      aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"}
    >
      {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );

  const designLink = (
    <Link
      to="/design"
      className="min-h-11 inline-flex items-center gap-1.5 px-1 text-sm font-medium text-blackolive dark:text-isabelline hover:text-bronze transition-colors"
    >
      <Sparkles
        className="w-4 h-4 text-[#C98A1B] dark:text-amber"
        aria-hidden="true"
      />{" "}
      Design mode
    </Link>
  );

  return (
    <div
      className={`min-h-screen overflow-x-clip transition-colors duration-200 ${
        darkMode
          ? "bg-blackolive text-isabelline"
          : "bg-isabelline text-blackolive"
      } font-sans flex flex-col justify-between`}
    >
      <header
        className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors duration-200 ${
          darkMode
            ? "bg-blackolive/80 border-aurometalsaurus/25"
            : "bg-isabelline/85 border-lightgray"
        }`}
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-6 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="min-h-11 inline-flex items-center font-semibold text-lg tracking-tight hover:text-bronze transition-colors"
          >
            {portfolioData.name}
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Main" className="hidden lg:flex items-center gap-5">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                aria-current={n.match(location.pathname) ? "page" : undefined}
                className={`min-h-11 inline-flex items-center text-sm transition-colors hover:text-bronze ${
                  n.match(location.pathname)
                    ? "text-bronze font-medium"
                    : "text-aurometalsaurus dark:text-quicksilver"
                }`}
              >
                {n.label}
              </Link>
            ))}
            <span
              className={`h-4 w-px ${darkMode ? "bg-aurometalsaurus/40" : "bg-lightgray"}`}
              aria-hidden="true"
            />
            {designLink}
            {themeButton}
            <a
              href="/#contact"
              className="min-h-10 text-sm font-medium px-3.5 rounded-md border border-aurometalsaurus/30 dark:border-aurometalsaurus/50 hover:border-bronze hover:text-bronze transition-colors inline-flex items-center gap-1.5"
            >
              <Mail className="w-4 h-4" aria-hidden="true" /> Contact
            </a>
          </nav>

          {/* Mobile Nav Toggle */}
          <div className="flex items-center gap-1 lg:hidden">
            {themeButton}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-md text-aurometalsaurus dark:text-quicksilver"
              aria-label="Menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Main"
            className={`lg:hidden border-t px-5 py-2 flex flex-col text-[15px] ${
              darkMode
                ? "bg-blackolive border-aurometalsaurus/25"
                : "bg-isabelline border-lightgray"
            }`}
          >
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                aria-current={n.match(location.pathname) ? "page" : undefined}
                className={`min-h-11 flex items-center ${n.match(location.pathname) ? "text-bronze font-medium" : ""}`}
              >
                {n.label}
              </Link>
            ))}
            {designLink}
            <a
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="min-h-11 flex items-center gap-2 text-bronze font-medium"
            >
              <Mail className="w-4 h-4" aria-hidden="true" /> Contact
            </a>
          </nav>
        )}
      </header>

      <main className="max-w-4xl mx-auto px-5 sm:px-6 w-full flex-grow flex flex-col">
        {children}
      </main>

      <footer
        className={`border-t py-8 transition-colors duration-200 w-full ${
          darkMode
            ? "border-aurometalsaurus/25 text-quicksilver"
            : "border-lightgray text-aurometalsaurus"
        }`}
      >
        <div className="max-w-4xl mx-auto px-5 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p className="mono text-xs">
            © {new Date().getFullYear()} {portfolioData.name} ·{" "}
            {portfolioData.location}
          </p>
          <div className="flex items-center gap-5">
            <a
              href={portfolioData.socials.github}
              target="_blank"
              rel="noreferrer"
              className="min-h-11 inline-flex items-center hover:text-bronze transition-colors"
            >
              GitHub
            </a>
            <a
              href={portfolioData.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="min-h-11 inline-flex items-center hover:text-bronze transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={portfolioData.socials.email}
              className="min-h-11 inline-flex items-center hover:text-bronze transition-colors"
            >
              Email
            </a>
            <Link
              to="/design"
              className="min-h-11 inline-flex items-center hover:text-bronze transition-colors"
            >
              Design mode
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
