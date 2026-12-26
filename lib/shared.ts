import { createGetUrl } from "fumadocs-core/source"

export const appName = "Курс DevOps"
export const courseRoute = "/course"
export const docsImageRoute = "/og/docs"

// fill this with your actual GitHub info, for example:
export const gitConfig = {
  user: "MuhametshinDenis",
  repo: "devops-course",
  branch: "main",
}

const getImageUrl = createGetUrl(docsImageRoute)

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, "image.webp"]

  return { segments, url: getImageUrl(segments, page.locale) }
}
