export const isPagesExport = process.env.PAGES_EXPORT === "true"

export function withBasePath(path: `/${string}`) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`
}
