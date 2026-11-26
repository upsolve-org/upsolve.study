export type AppRoute = "/" | "/founding-members"

export function normalizePathname(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, "") || "/"
  if (cleaned === "/founding-members") {
    return "/founding-members"
  }
  return "/"
}
