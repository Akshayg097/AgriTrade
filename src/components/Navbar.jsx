import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Marketplace", href: "#marketplace" },
  { label: "How It Works", href: "#how-it-works" },
];

function getInitialTheme() {
  try {
    return localStorage.getItem("agritrade-theme") === "dark";
  } catch {
    return false;
  }
}

export default function Navbar() {
  const [isDark, setIsDark] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    try {
      localStorage.setItem("agritrade-theme", isDark ? "dark" : "light");
    } catch {
      // Storage may be blocked; the toggle still works.
    }
  }, [isDark]);

  const linkClass = "px-3 py-2 rounded-md font-label text-label-md";
  const buttonClass =
    "inline-flex items-center justify-center min-h-11 rounded-md border border-outline-variant bg-surface text-on-surface hover:bg-surface-muted dark:border-[#2E3B30] dark:bg-[#141B15] dark:text-[#EBF2EA] dark:hover:bg-[#232F25]";

  return (
    <header className="sticky top-0 z-20 bg-surface-card border-b border-outline-variant shadow-clay-card dark:bg-[#19221B] dark:border-[#2E3B30] dark:shadow-none">
      <div className="max-w-7xl mx-auto px-gutter-lg py-3 flex items-center justify-between gap-gutter-md flex-wrap">
        {/* Left side */}
        <div className="flex items-center gap-gutter-lg flex-wrap">
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-primary text-headline-lg dark:text-[#66BB6A]" aria-hidden="true">
              agriculture
            </span>
            <span className="font-headline text-title-lg text-on-surface dark:text-[#EBF2EA]">AgriTrade AI</span>
          </div>

          <nav aria-label="Public navigation" className="flex items-center gap-gutter-xs flex-wrap">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`${linkClass} text-on-surface-muted hover:bg-surface-muted dark:text-[#B4C2B3] dark:hover:bg-[#232F25]`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#login"
              className={`${linkClass} text-primary-deep hover:bg-primary-container dark:text-[#81C784] dark:hover:bg-[#1C3522]`}
            >
              Log In
            </a>
          </nav>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-gutter-sm flex-wrap">
          <span className="px-3 py-1 rounded-full bg-surface-muted text-on-surface-muted font-label text-label-md dark:bg-[#232F25] dark:text-[#B4C2B3]">
            Sample data
          </span>

          <button type="button" className={`${buttonClass} gap-1.5 px-3 py-2 font-label text-label-md`}>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">translate</span>
            <span>English · ಕನ್ನಡ · हिंदी</span>
          </button>

          <button
            type="button"
            onClick={() => setIsDark(!isDark)}
            aria-label="Toggle dark mode"
            aria-pressed={isDark}
            className={`${buttonClass} w-11 h-11`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {isDark ? "light_mode" : "dark_mode"}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}