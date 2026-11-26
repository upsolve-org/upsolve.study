import type { ClubProject } from "../domain/project"

export const CLUB_PROJECTS: ClubProject[] = [
  {
    id: "upsolve-learn",
    code: "PROJECT // 01",
    name: "UPsolve Learn",
    category: "Learning Tool",
    url: "https://learn.upsolve.study/",
    displayUrl: "learn.upsolve.study",
    description:
      "The collective's interactive learning tool—built to help students study computer science topics, sharpen problem-solving workflows, and build mastery through structured practice.",
    highlights: ["Interactive Learning", "Study Tooling", "Club Flagship"],
    accent: "green",
    ctaLabel: "Launch learn.upsolve.study",
  },
  {
    id: "upsolve-comprog",
    code: "PROJECT // 02",
    name: "Competitive Programming Course",
    category: "CP Curriculum",
    url: "https://comprog.upsolve.study/",
    displayUrl: "comprog.upsolve.study",
    description:
      "UPsolve's structured competitive programming course covering core algorithms, data structures, and ICPC-style contest techniques from fundamentals to advanced problem solving.",
    highlights: ["Algorithms & DS", "ICPC Preparation", "Structured Course"],
    accent: "red",
    ctaLabel: "Open comprog.upsolve.study",
  },
]
