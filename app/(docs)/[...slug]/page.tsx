import { getMDXComponents } from "@/components/mdx"
import { getPageImageUrl, gitConfig } from "@/lib/shared"
import { source } from "@/lib/source"
import { isPagesExport, withBasePath } from "@/lib/site-path"
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from "fumadocs-ui/layouts/spacious/page"
import { createRelativeLink } from "fumadocs-ui/mdx"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Breadcrumb } from "@/layouts/spacious/page/slots/breadcrumb"

export const dynamicParams = false

export default async function Page(props: PageProps<"/[...slug]">) {
  const params = await props.params
  const page = source.getPage(params.slug)
  if (!page) notFound()

  const MDX = page.data.body
  const markdownPath = `${page.url}.md`
  const markdownUrl = isPagesExport
    ? withBasePath(`/llms.mdx${markdownPath}`)
    : markdownPath

  return (
    <DocsPage
      toc={page.data.toc}
      full={page.data.full}
      breadcrumb={{
        includeRoot: false,
        includePage: true,
        includeSeparator: true,
        className:
          page.data.toc.length > 0
            ? "max-md:[&_[data-reading-progress]]:hidden"
            : undefined,
      }}
      tableOfContentPopover={{
        trigger: { className: "md:[&>[role=progressbar]]:hidden" },
      }}
      slots={{
        breadcrumb: Breadcrumb,
      }}
    >
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-0">
        {page.data.description}
      </DocsDescription>
      <div className="flex flex-row gap-2 items-center border-b pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover
          markdownUrl={markdownUrl}
          githubUrl={`https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/content/docs/${encodeURI(page.path)}`}
        />
      </div>
      <DocsBody>
        <MDX
          components={getMDXComponents({
            // this allows you to link to other pages with relative file paths
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>
    </DocsPage>
  )
}

export async function generateStaticParams() {
  return source.generateParams()
}

export async function generateMetadata(
  props: PageProps<"/[...slug]">
): Promise<Metadata> {
  const params = await props.params
  const page = source.getPage(params.slug)
  if (!page) notFound()

  return {
    title: page.data.title,
    description: page.data.description,
    openGraph: {
      images: withBasePath(`/${getPageImageUrl(page).url.replace(/^\//, "")}`),
    },
  }
}
