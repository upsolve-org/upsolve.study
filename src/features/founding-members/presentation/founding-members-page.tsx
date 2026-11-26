import { ArrowLeft, ArrowUpRight, UserRound } from "lucide-react"
import { FOUNDING_MEMBERS } from "../data/founding-members"

interface FoundingMembersPageProps {
  onNavigate: (path: string, hash?: string) => void
}

export function FoundingMembersPage({ onNavigate }: FoundingMembersPageProps) {
  return (
    <main id="top" className="w-full">
      {/* Stage A: Brand Dark (#202020) Hero Banner */}
      <div className="mx-auto w-full max-w-[calc(var(--hw-teams-col)+2*var(--hw-teams-pad-x))] px-[var(--hw-teams-pad-x)]">
        <section
          aria-label="Founding Members Header"
          className="py-12 md:py-18 flex flex-col gap-8"
        >
          <div>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault()
                onNavigate("/")
              }}
              className="hw-mono text-xs nw-subnav-trigger text-[var(--hermes-white)]/75 hover:text-[var(--hermes-white)]"
            >
              <ArrowLeft className="size-3.5" />
              <span className="nw-subnav-trigger-label">Back to UPsolve</span>
            </a>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-4">
            <div className="flex flex-col items-start gap-5">
              <div className="inline-flex items-center gap-2 border border-[var(--hermes-stroke)] bg-[var(--hermes-dark-well)] px-2.5 py-1">
                <span className="size-2 bg-[var(--brand-green-bright)]" />
                <span className="hw-mono text-[11px] text-[var(--hermes-white)]/80">
                  FOUNDING COHORT // AY 2026–2027
                </span>
              </div>

              <h1 className="hw-gothic m-0 text-[length:var(--hw-teams-hero-display)] font-extralight leading-[0.94] tracking-[-0.025em] text-[var(--hermes-white)]">
                Founding Members
              </h1>

              <p className="text-base sm:text-lg leading-[1.6] text-[var(--hermes-white)]/75 max-w-[58ch] m-0">
                The founders and discipline leads building UPsolve across
                competitive programming, hackathons, engineering, and venture
                pitching.
              </p>
            </div>

            {/* Compact telemetry block */}
            <div className="grid grid-cols-3 gap-px bg-[var(--hermes-stroke)] border border-[var(--hermes-stroke)] shrink-0">
              <div className="bg-[var(--hermes-dark-well)] px-4 py-3 flex flex-col gap-1">
                <span className="hw-mono text-[10px] text-[var(--hermes-white)]/50">
                  Founders
                </span>
                <span className="hw-gothic text-2xl text-[var(--hermes-white)] tabular-nums">
                  {String(FOUNDING_MEMBERS.length).padStart(2, "0")}
                </span>
              </div>
              <div className="bg-[var(--hermes-dark-well)] px-4 py-3 flex flex-col gap-1">
                <span className="hw-mono text-[10px] text-[var(--hermes-white)]/50">
                  Cohort
                </span>
                <span className="hw-gothic text-2xl text-[var(--brand-green-bright)]">
                  2026
                </span>
              </div>
              <div className="bg-[var(--hermes-dark-well)] px-4 py-3 flex flex-col gap-1">
                <span className="hw-mono text-[10px] text-[var(--hermes-white)]/50">
                  Status
                </span>
                <span className="hw-gothic text-2xl text-[var(--brand-red-bright)]">
                  Active
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Stage B: High-Craft Editorial Stage (Paper / Retunable to Dark) */}
      <div className="hw-stage-panel relative w-full border-t border-[var(--hermes-stroke)]">
        <div className="mx-auto w-full max-w-[calc(var(--hw-teams-col)+2*var(--hw-teams-pad-x))] px-[var(--hw-teams-pad-x)] py-16 md:py-24">
          {/* Editorial Section Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b hw-dotted-rule">
            <div className="flex flex-col gap-2">
              <p className="hw-mono text-xs text-[var(--brand-green)] m-0">
                // FOUNDING DIRECTORY · LEADERSHIP &amp; TRACK LEADS
              </p>
              <h2 className="hw-gothic text-[length:var(--hw-teams-display)] font-normal leading-[0.95] text-[var(--surface-panel-ink)] m-0">
                Founding Roster
              </h2>
            </div>

            <span className="hw-mono text-xs text-[var(--surface-panel-muted)]">
              [{String(FOUNDING_MEMBERS.length).padStart(2, "0")} FOUNDING MEMBERS]
            </span>
          </div>

          {/* Founding Member Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-10 border-b hw-dotted-rule">
            {FOUNDING_MEMBERS.map((member) => {
              const isGreen = member.accent === "green"
              const accentVar = isGreen
                ? "var(--brand-green)"
                : "var(--brand-red)"

              return (
                <article
                  key={member.id}
                  className="group border border-[var(--surface-panel-solid-line)] bg-[var(--surface-panel-card)] p-6 flex flex-col justify-between gap-6 transition-colors duration-150 hover:border-[var(--surface-panel-ink)]/50"
                >
                  <div className="flex flex-col gap-5">
                    {/* Top row: Slot number + role tag */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="hw-mono text-xs font-medium"
                        style={{ color: accentVar }}
                      >
                        #{member.slot} // {member.tag}
                      </span>
                      {member.isPlaceholder ? (
                        <span className="hw-mono text-[10px] px-2 py-0.5 border border-dashed border-[var(--surface-panel-line)] text-[var(--surface-panel-muted)]">
                          :PLACEHOLDER:
                        </span>
                      ) : null}
                    </div>

                    {/* Monogram / Avatar + Identity */}
                    <div className="flex items-start gap-4">
                      <div
                        aria-hidden="true"
                        className={`size-14 shrink-0 flex items-center justify-center ${
                          member.isPlaceholder
                            ? "border border-dashed border-[var(--surface-panel-line)] bg-[var(--surface-panel-well)] text-[var(--surface-panel-muted)]"
                            : "border border-[var(--surface-panel-solid-line)] bg-[var(--surface-panel-well)] text-[var(--surface-panel-ink)]"
                        }`}
                      >
                        {member.isPlaceholder ? (
                          <UserRound className="size-6 opacity-60" />
                        ) : (
                          <span className="hw-gothic text-2xl font-normal tracking-tight">
                            {member.initials}
                          </span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="hw-gothic text-2xl sm:text-[28px] font-normal leading-[1.02] text-[var(--surface-panel-ink)] m-0">
                          {member.name}
                        </h3>
                        <p
                          className="hw-mono text-[11px] leading-snug mt-1.5 m-0"
                          style={{ color: accentVar }}
                        >
                          {member.role}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-[var(--surface-panel-muted)] m-0">
                      {member.focus}
                    </p>
                  </div>

                  <div className="pt-4 border-t hw-dotted-rule flex items-center justify-between gap-2">
                    <span className="hw-mono text-[11px] px-2 py-0.5 border border-[var(--surface-panel-solid-line)] bg-[var(--surface-panel-well)] text-[var(--surface-panel-ink)]">
                      :
                      {member.track === "Competitive Programming"
                        ? "CP"
                        : member.track}
                      :
                    </span>
                    <span className="hw-mono text-[10px] text-[var(--surface-panel-muted)]">
                      AY 2026–2027
                    </span>
                  </div>
                </article>
              )
            })}
          </div>

          {/* Bottom Cross-Navigation Bar */}
          <div className="pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[var(--surface-panel-muted)] m-0 max-w-[54ch]">
              Explore the open tools and courses built by the collective, or
              review our latest competition dispatches.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="/#projects"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate("/", "projects")
                }}
                data-variant="primary"
                className="hermes-button"
              >
                <span>Club Projects</span>
                <ArrowUpRight className="size-4" />
                <span aria-hidden="true" className="hermes-button-hover-border" />
              </a>
              <a
                href="/#wins"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate("/", "wins")
                }}
                data-variant="outline"
                className="hermes-button"
              >
                <span>1st Sem Dispatches</span>
                <span aria-hidden="true" className="hermes-button-hover-border" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
