export type FoundingRoleTrack =
  | "Leadership"
  | "Operations"
  | "Competitive Programming"
  | "Hackathons"
  | "Pitching"
  | "CTF"
  | "Engineering"
  | "Design"
  | "Partnerships"
  | "Community"

export interface FoundingMember {
  id: string
  slot: string
  tag: string
  name: string
  initials: string
  role: string
  track: FoundingRoleTrack
  focus: string
  accent: "green" | "red"
  isPlaceholder: boolean
}
