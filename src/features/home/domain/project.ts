export interface ClubProject {
  id: string
  code: string
  name: string
  category: string
  url: string
  displayUrl: string
  description: string
  highlights: string[]
  accent: "green" | "red"
  ctaLabel: string
}
