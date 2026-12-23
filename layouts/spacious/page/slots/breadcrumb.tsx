"use client"
import {
  type BreadcrumbOptions,
  getBreadcrumbItemsFromPath,
} from "fumadocs-core/breadcrumb"
import Link from "fumadocs-core/link"
import {
  type ComponentProps,
  Fragment,
  useEffect,
  useMemo,
  useState,
} from "react"
import { useTreeContext, useTreePath } from "fumadocs-ui/contexts/tree"
import { cn } from "../../../../lib/cn"

export type BreadcrumbProps = BreadcrumbOptions &
  ComponentProps<"nav"> & { showProgress?: boolean }

export function useBreadcrumbItems({
  includeRoot,
  includeSeparator,
  includePage,
}: BreadcrumbOptions = {}) {
  const path = useTreePath()
  const { root } = useTreeContext()

  return useMemo(
    () =>
      getBreadcrumbItemsFromPath(root, path, {
        includePage,
        includeSeparator,
        includeRoot,
      }),
    [includePage, includeRoot, includeSeparator, path, root]
  )
}

function ReadingProgress() {
  const [progress, setProgress] = useState(1)

  useEffect(() => {
    let frame = 0

    const update = () => {
      cancelAnimationFrame(frame)

      frame = requestAnimationFrame(() => {
        const element = document.scrollingElement
        if (!element) return

        const scrollable = element.scrollHeight - element.clientHeight

        // Если прокрутка не нужна - показываем 100%
        if (scrollable <= 1) {
          setProgress(1)
          return
        }

        setProgress(Math.min(1, Math.max(0, element.scrollTop / scrollable)))
      })
    }

    update()

    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)

    const observer = new ResizeObserver(update)
    observer.observe(document.documentElement)
    observer.observe(document.body)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
      observer.disconnect()
    }
  }, [])

  const radius = 7
  const circumference = 2 * Math.PI * radius

  return (
    <svg
      data-reading-progress=""
      viewBox="0 0 18 18"
      className="size-[18px] -rotate-90 shrink-0"
    >
      <circle
        cx="9"
        cy="9"
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeOpacity=".2"
        strokeWidth="2"
      />

      <circle
        cx="9"
        cy="9"
        r={radius}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={circumference * (1 - progress)}
        style={{
          transition: "stroke-dashoffset 600ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
    </svg>
  )
}

/**
 * The folders of current page
 */
export function Breadcrumb({
  includeRoot,
  includeSeparator,
  includePage,
  showProgress = true,
  className,
  ...props
}: BreadcrumbProps) {
  const items = useBreadcrumbItems({
    includeRoot,
    includeSeparator,
    includePage,
  })
  if (items.length === 0) return

  return (
    <nav
      className={cn(
        "flex items-center gap-1.5 min-w-0 text-sm text-fd-muted-foreground",
        className
      )}
      {...props}
    >
      {items.map((item, i) => {
        const isLast = i === items.length - 1

        return (
          <Fragment key={i}>
            {i > 0 && (
              <span className="shrink-0 text-fd-muted-foreground/50">/</span>
            )}

            <span className="flex min-w-0 items-center gap-1.5 truncate">
              {isLast && showProgress && <ReadingProgress />}

              {item.url && !isLast ? (
                <Link
                  href={item.url}
                  className="truncate transition-colors hover:text-fd-accent-foreground"
                >
                  {item.name}
                </Link>
              ) : (
                <span className="truncate">{item.name}</span>
              )}
            </span>
          </Fragment>
        )
      })}
    </nav>
  )
}
