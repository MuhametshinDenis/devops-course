import { baseOptions } from "@/lib/layout.shared"
import { source } from "@/lib/source"
import { DocsLayout } from "fumadocs-ui/layouts/spacious"
import { BookOpen, Library } from "lucide-react"

export default function Layout({ children }: LayoutProps<"/docs">) {
  return (
    <DocsLayout
      tree={source.getPageTree()}
      {...baseOptions()}
      tabs={[
        {
          icon: <BookOpen />,
          title: "Курс DevOps",
          description: "Последовательное изучение DevOps на практике",
          url: "/docs",
        },
        {
          icon: <Library />,
          title: "Справочник",
          description: "Команды, инструменты и техническая документация",
          url: "/docs/reference",
        },
      ]}
    >
      {children}
    </DocsLayout>
  )
}
