import { baseOptions } from "@/lib/layout.shared"
import { source } from "@/lib/source"
import { DocsLayout } from "fumadocs-ui/layouts/spacious"
import type { ReactNode } from "react"
import { CourseDownloads } from "./course-downloads"

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout
      tree={source.getPageTree()}
      {...baseOptions()}
      links={[{ type: "custom", on: "menu", children: <CourseDownloads /> }]}
    >
      {children}
    </DocsLayout>
  )
}
