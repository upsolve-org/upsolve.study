import { ArrowUpRight, BookOpen, Terminal } from "lucide-react"
import { CLUB_PROJECTS } from "../../../data/projects"

const PROJECT_ICONS = {
  "upsolve-learn": BookOpen,
  "upsolve-comprog": Terminal,
} as const

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-label="Club Projects"
      className="scroll-mt-20 py-14 md:py-20 border-t border-dotted border-[var(--hermes-stroke)]"
    >
      {/* Hermes Editorial Dark-Stage Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10">
        <div className="flex flex-col gap-2">
          <p className="hw-mono text-xs text-[var(--brand-red-bright)] m-0">
            // CLUB PROJECTS · OPEN INFRASTRUCTURE
          </p>
          <h2 className="hw-gothic text-[length:var(--hw-teams-display)] font-normal leading-[0.95] text-[var(--hermes-white)] m-0">
            Built by UPsolve
          </h2>
        </div>
        <p className="hw-mono text-[11px] text-[var(--hermes-white)]/60 m-0">
          [TOOLS &amp; CURRICULA SHIPPED BY THE COLLECTIVE]
        </p>
      </div>

      {/* 2-Column Flagship Project Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {CLUB_PROJECTS.map((project) => {
          const Icon =
            PROJECT_ICONS[project.id as keyof typeof PROJECT_ICONS] ?? BookOpen
          const isGreen = project.accent === "green"
          const accentColor = isGreen
            ? "var(--brand-green-bright)"
            : "var(--brand-red-bright)"

          return (
            <article
              key={project.id}
              className="group relative isolation-auto bg-[var(--hermes-dark-well)] border border-[var(--hermes-stroke)] p-6 sm:p-8 flex flex-col justify-between gap-8 overflow-clip transition-colors duration-150 hover:border-[var(--hermes-white)]/45"
            >
              {/* Subtle corner glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -right-20 size-56 rounded-full opacity-20 transition-opacity duration-200 group-hover:opacity-45"
                style={{
                  background: `radial-gradient(circle, ${accentColor}, transparent 70%)`,
                }}
              />

              <div className="flex flex-col gap-5 relative z-10">
                {/* Top metadata strip */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="size-2"
                      style={{ backgroundColor: accentColor }}
                    />
                    <span
                      className="hw-mono text-xs"
                      style={{ color: accentColor }}
                    >
                      {project.code}
                    </span>
                  </div>

                  <span className="hw-mono text-[11px] px-2 py-0.5 border border-[var(--hermes-stroke)] bg-[var(--hermes-primary)] text-[var(--hermes-white)]/75 inline-flex items-center gap-1.5">
                    <Icon className="size-3" />
                    <span>:{project.category}:</span>
                  </span>
                </div>

                {/* Title & domain */}
                <div className="flex flex-col gap-2">
                  <h3 className="hw-gothic text-[length:var(--hw-teams-feature-title)] font-normal leading-[1.02] text-[var(--hermes-white)] m-0">
                    {project.name}
                  </h3>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="hw-mono text-xs text-[var(--hermes-white)]/60 hover:text-[var(--hermes-white)] inline-flex items-center gap-1 w-fit transition-colors"
                  >
                    <span>{project.displayUrl}</span>
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </div>

                <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--hermes-white)]/75 m-0 max-w-[54ch]">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-col gap-5 relative z-10 pt-5 border-t border-dotted border-[var(--hermes-stroke)]">
                {/* Highlights */}
                <div className="flex flex-wrap gap-2">
                  {project.highlights.map((item) => (
                    <span
                      key={item}
                      className="hw-mono text-[10px] px-2 py-1 border border-[var(--hermes-stroke)] bg-[var(--hermes-primary)]/70 text-[var(--hermes-white)]/70"
                    >
                      :{item}:
                    </span>
                  ))}
                </div>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  data-variant={isGreen ? "green" : "secondary"}
                  className="hermes-button w-full justify-between"
                >
                  <span>{project.ctaLabel}</span>
                  <ArrowUpRight className="size-4" />
                  <span
                    aria-hidden="true"
                    className="hermes-button-hover-border"
                  />
                </a>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
