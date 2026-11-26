import { type MouseEvent, useEffect, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import type { MarketingTheme } from "@/app/App"
import { CLUB_INFO } from "@/core/constants/site"
import type { AppRoute } from "@/core/lib/navigation"

interface SiteHeaderProps {
  theme: MarketingTheme
  currentRoute: AppRoute
  onToggleTheme: () => void
  onNavigate: (path: string, hash?: string) => void
}

export function SiteHeader({
  theme,
  currentRoute,
  onToggleTheme,
  onNavigate,
}: SiteHeaderProps) {
  const [pinned, setPinned] = useState(false)

  useEffect(() => {
    function onScroll() {
      setPinned(window.scrollY > 240)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  function handleNavClick(
    e: MouseEvent<HTMLAnchorElement>,
    path: string,
    hash?: string,
  ) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return
    }
    e.preventDefault()
    onNavigate(path, hash)
  }

  const isFoundersActive = currentRoute === "/founding-members"

  return (
    <>
      {/* Primary Hermes 3-Column Brand Header */}
      <header
        data-surface="brand"
        className="marketing-header relative z-[90] text-[var(--hermes-white)]"
      >
        <nav
          data-research-nav=""
          aria-label="UPsolve"
          className="mx-auto w-full max-w-[calc(var(--hw-teams-col)+2*var(--hw-teams-pad-x))] px-[var(--hw-teams-pad-x)] flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] md:gap-x-6 pt-9 pb-5"
        >
          {/* Left column */}
          <div className="flex items-center gap-x-4 lg:gap-x-5 max-md:hidden">
            <a
              href="/#tracks"
              onClick={(e) => handleNavClick(e, "/", "tracks")}
              className="hw-mono text-[11px] nw-subnav-trigger opacity-80 hover:opacity-100 whitespace-nowrap"
            >
              <span className="nw-subnav-trigger-label">Tracks</span>
            </a>
            <a
              href="/#projects"
              onClick={(e) => handleNavClick(e, "/", "projects")}
              className="hw-mono text-[11px] nw-subnav-trigger opacity-80 hover:opacity-100 whitespace-nowrap"
            >
              <span className="nw-subnav-trigger-label">Projects</span>
            </a>
            <a
              href="/#wins"
              onClick={(e) => handleNavClick(e, "/", "wins")}
              className="hw-mono text-[11px] nw-subnav-trigger opacity-80 hover:opacity-100 whitespace-nowrap"
            >
              <span className="nw-subnav-trigger-label">Dispatches</span>
            </a>
            <a
              href="/#internships"
              onClick={(e) => handleNavClick(e, "/", "internships")}
              className="hw-mono text-[11px] nw-subnav-trigger opacity-80 hover:opacity-100 whitespace-nowrap"
            >
              <span className="nw-subnav-trigger-label">
                Internships<span className="hidden xl:inline"> &amp; Programs</span>
              </span>
            </a>
            <a
              href="/founding-members"
              onClick={(e) => handleNavClick(e, "/founding-members")}
              aria-current={isFoundersActive ? "page" : undefined}
              className={`hw-mono text-[11px] nw-subnav-trigger whitespace-nowrap ${
                isFoundersActive
                  ? "text-[var(--brand-green-bright)] opacity-100"
                  : "opacity-80 hover:opacity-100"
              }`}
            >
              <span className="nw-subnav-trigger-label">Founders</span>
            </a>
          </div>

          {/* Center actual UPsolve logo */}
          <a
            href="/"
            onClick={(e) => handleNavClick(e, "/")}
            aria-label="UPsolve home"
            className="flex shrink-0 items-center justify-center focus-visible:outline-1 focus-visible:outline-[var(--brand-green-bright)]"
          >
            <img
              src={CLUB_INFO.logo}
              alt="UPsolve"
              className="size-12 sm:size-14 object-contain transition-transform duration-200 ease-out hover:scale-105"
            />
          </a>

          {/* Right column */}
          <div className="flex items-center justify-end gap-x-6 max-md:hidden">
            <button
              type="button"
              onClick={onToggleTheme}
              className="hw-mono text-[length:var(--hw-teams-label)] nw-subnav-trigger opacity-75 hover:opacity-100"
              title="Retune stage contrast"
            >
              <span className="nw-subnav-trigger-label">
                Stage:{theme === "hybrid" ? "Paper" : "Dark"}
              </span>
            </button>

            <a
              href={CLUB_INFO.github}
              target="_blank"
              rel="noreferrer"
              className="hw-mono text-[length:var(--hw-teams-label)] nw-subnav-trigger opacity-80 hover:opacity-100"
            >
              <span className="nw-subnav-trigger-label">GitHub</span>
              <ArrowUpRight className="size-3.5" />
            </a>

            <a
              href="/#wins"
              onClick={(e) => handleNavClick(e, "/", "wins")}
              data-variant="secondary"
              className="hermes-button"
            >
              <span>1st Sem Wins</span>
              <span aria-hidden="true" className="hermes-button-hover-border" />
            </a>
          </div>

          {/* Mobile compact controls */}
          <div className="flex items-center gap-2 md:hidden">
            <a
              href="/founding-members"
              onClick={(e) => handleNavClick(e, "/founding-members")}
              className={`hw-mono text-[11px] px-2 py-1.5 border border-[var(--hermes-stroke)] ${
                isFoundersActive
                  ? "text-[var(--brand-green-bright)] border-[var(--brand-green-bright)]/60"
                  : "text-[var(--hermes-white)]/80"
              }`}
            >
              Founders
            </a>
            <button
              type="button"
              onClick={onToggleTheme}
              className="hw-mono text-[11px] px-2 py-1.5 border border-[var(--hermes-stroke)] text-[var(--hermes-white)]/80"
            >
              :{theme === "hybrid" ? "Paper" : "Dark"}:
            </button>
            <a
              href="/#projects"
              onClick={(e) => handleNavClick(e, "/", "projects")}
              data-variant="secondary"
              className="hermes-button !min-h-8 !py-1.5 !px-2.5 !text-[11px]"
            >
              <span>Projects</span>
              <span aria-hidden="true" className="hermes-button-hover-border" />
            </a>
          </div>
        </nav>
      </header>

      {/* Pinned Floating Sub-Nav on Scroll (Hermes marketing-paper-nav) */}
      <div
        aria-hidden={!pinned}
        className={`fixed top-[var(--hw-frame)] inset-x-[var(--hw-frame)] z-[95] border-b border-[var(--hermes-stroke)] bg-[var(--hermes-primary)]/95 backdrop-blur-md transition-[transform,opacity] duration-200 ${
          pinned
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <nav
          aria-label="UPsolve, pinned"
          className="mx-auto w-full max-w-[calc(var(--hw-teams-col)+2*var(--hw-teams-pad-x))] px-[var(--hw-teams-pad-x)] h-14 flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] md:gap-x-6"
        >
          <div className="flex items-center gap-x-4 max-md:hidden">
            <a
              href="/#tracks"
              onClick={(e) => handleNavClick(e, "/", "tracks")}
              className="hw-mono text-[11px] nw-subnav-trigger opacity-70 hover:opacity-100 whitespace-nowrap"
            >
              <span className="nw-subnav-trigger-label">Tracks</span>
            </a>
            <a
              href="/#projects"
              onClick={(e) => handleNavClick(e, "/", "projects")}
              className="hw-mono text-[11px] nw-subnav-trigger opacity-70 hover:opacity-100 whitespace-nowrap"
            >
              <span className="nw-subnav-trigger-label">Projects</span>
            </a>
            <a
              href="/#wins"
              onClick={(e) => handleNavClick(e, "/", "wins")}
              className="hw-mono text-[11px] nw-subnav-trigger opacity-70 hover:opacity-100 whitespace-nowrap"
            >
              <span className="nw-subnav-trigger-label">Dispatches</span>
            </a>
            <a
              href="/#internships"
              onClick={(e) => handleNavClick(e, "/", "internships")}
              className="hw-mono text-[11px] nw-subnav-trigger opacity-70 hover:opacity-100 whitespace-nowrap"
            >
              <span className="nw-subnav-trigger-label">
                Internships<span className="hidden xl:inline"> &amp; Programs</span>
              </span>
            </a>
            <a
              href="/founding-members"
              onClick={(e) => handleNavClick(e, "/founding-members")}
              aria-current={isFoundersActive ? "page" : undefined}
              className={`hw-mono text-[11px] nw-subnav-trigger whitespace-nowrap ${
                isFoundersActive
                  ? "text-[var(--brand-green-bright)] opacity-100"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              <span className="nw-subnav-trigger-label">Founders</span>
            </a>
          </div>

          <a
            href="/"
            onClick={(e) => handleNavClick(e, "/")}
            aria-label="UPsolve top"
            className="flex items-center gap-2"
          >
            <img
              src={CLUB_INFO.logo}
              alt=""
              className="size-8 object-contain transition-transform duration-200 hover:rotate-12"
            />
          </a>

          <div className="flex items-center justify-end gap-x-5">
            <button
              type="button"
              onClick={onToggleTheme}
              className="hw-mono text-[11px] nw-subnav-trigger opacity-70 hover:opacity-100 max-sm:hidden"
            >
              <span className="nw-subnav-trigger-label">
                Stage:{theme === "hybrid" ? "Paper" : "Dark"}
              </span>
            </button>
            <a
              href={CLUB_INFO.github}
              target="_blank"
              rel="noreferrer"
              data-variant="green"
              className="hermes-button !min-h-8 !py-1.5 !px-3 !text-[11px]"
            >
              <span>GitHub Org</span>
              <ArrowUpRight className="size-3.5" />
              <span aria-hidden="true" className="hermes-button-hover-border" />
            </a>
          </div>
        </nav>
      </div>
    </>
  )
}
