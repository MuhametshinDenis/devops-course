"use client"

import {
  Boxes,
  GitBranch,
  GitCommitHorizontal,
  GitMerge,
  Globe,
  Monitor,
  Server,
  Split,
} from "lucide-react"
import { lazy, useEffect, useMemo, useRef, useState } from "react"
import { cn } from "@/lib/cn"

const ForceGraph2D = lazy(
  () => import("react-force-graph-2d")
) as typeof import("react-force-graph-2d").default

const icons = {
  browser: Monitor,
  virtualMachine: Boxes,
  proxy: Split,
  web: Globe,
  api: Server,
  commit: GitCommitHorizontal,
  merge: GitMerge,
}

interface GraphNode {
  id: string
  text: string
  description: string
  label?: string
  lane: "neutral" | "primary" | "secondary"
  icon: keyof typeof icons
}

interface Graph {
  nodes: GraphNode[]
  links: { source: string; target: string }[]
}

const laneColors = {
  neutral: "text-fd-muted-foreground",
  primary: "text-fd-accent-foreground",
  secondary: "text-sky-700 dark:text-sky-400",
}

const rowHeight = 68

export function GraphView({
  graph,
  direction = "up",
}: {
  graph: Graph
  direction?: "up" | "down"
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  const [selected, setSelected] = useState(
    direction === "down" ? graph.nodes[0] : graph.nodes.at(-1)
  )
  const [hovered, setHovered] = useState<GraphNode>()
  const active = hovered ?? selected
  const height = graph.nodes.length * rowHeight

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const observer = new ResizeObserver(([entry]) => {
      setWidth(Math.floor(entry.contentRect.width))
    })
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  const nodes = useMemo(
    () => (direction === "down" ? graph.nodes : [...graph.nodes].reverse()),
    [graph, direction]
  )
  // Keep the branch lanes aligned with the buttons as the container resizes.
  const data = useMemo(
    () => ({
      nodes: nodes.map((node, index) => ({
        ...node,
        fx: (node.lane === "secondary" ? 66 : 26) - width / 2,
        fy: (index + 0.5) * rowHeight - height / 2,
      })),
      links: graph.links.map((link) => ({ ...link })),
    }),
    [nodes, graph.links, width, height]
  )

  return (
    <div className="overflow-hidden rounded-2xl border border-fd-border bg-fd-card">
      <div className="bg-[radial-gradient(var(--color-fd-border)_1px,transparent_1px)] bg-size-[18px_18px] py-3">
        <div ref={containerRef} className="relative mx-auto max-w-[420px]">
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
          >
            {width > 0 && (
              <ForceGraph2D<GraphNode>
                graphData={data}
                width={width}
                height={height}
                minZoom={1}
                maxZoom={1}
                enablePointerInteraction={false}
                nodeVisibility={false}
                linkCanvasObject={(link, ctx) => {
                  const { source, target } = link
                  if (typeof source !== "object" || typeof target !== "object")
                    return

                  const secondary =
                    source.lane === "secondary" || target.lane === "secondary"
                  const middle = (source.fy! + target.fy!) / 2
                  ctx.strokeStyle = secondary
                    ? "#38bdf8"
                    : getComputedStyle(containerRef.current!).getPropertyValue(
                        target.lane === "neutral"
                          ? "--color-fd-muted-foreground"
                          : "--color-fd-primary"
                      )
                  ctx.lineWidth = 3
                  ctx.beginPath()
                  ctx.moveTo(source.fx!, source.fy!)
                  ctx.bezierCurveTo(
                    source.fx!,
                    middle,
                    target.fx!,
                    middle,
                    target.fx!,
                    target.fy!
                  )
                  ctx.stroke()
                  if (direction === "down") {
                    const x = target.fx!
                    const y = target.fy! - 20
                    ctx.beginPath()
                    ctx.moveTo(x - 5, y - 6)
                    ctx.lineTo(x, y)
                    ctx.lineTo(x + 5, y - 6)
                    ctx.stroke()
                  }
                }}
              />
            )}
          </div>
          {nodes.map((node) => {
            const isActive = node === active
            const Icon = icons[node.icon]
            return (
              <button
                key={node.id}
                type="button"
                aria-pressed={node === selected}
                onClick={() => setSelected(node)}
                onPointerEnter={() => setHovered(node)}
                onPointerLeave={() => setHovered(undefined)}
                onFocus={() => setSelected(node)}
                className={cn(
                  "relative flex w-full cursor-pointer items-center gap-3 rounded-xl text-left focus-visible:outline-2 focus-visible:outline-fd-ring",
                  node.lane === "secondary" ? "pl-[50px]" : "pl-2.5"
                )}
                style={{ height: rowHeight }}
              >
                <span
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-current bg-fd-card motion-safe:transition-shadow",
                    laneColors[node.lane],
                    isActive &&
                      "shadow-[0_0_0_5px_color-mix(in_srgb,currentColor_15%,transparent)]"
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="flex flex-col items-start gap-1">
                  <span
                    className={cn(
                      "text-sm font-medium leading-5",
                      isActive ? laneColors[node.lane] : "text-fd-foreground"
                    )}
                  >
                    {node.text}
                  </span>
                  {node.label && (
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 rounded-md bg-fd-muted px-1.5 py-0.5 font-mono text-xs",
                        laneColors[node.lane]
                      )}
                    >
                      {direction === "up" && (
                        <GitBranch className="size-3" aria-hidden="true" />
                      )}
                      {node.label}
                    </span>
                  )}
                </span>
              </button>
            )
          })}
        </div>
      </div>
      <div
        className="flex min-h-16 items-center gap-3 border-t border-fd-border bg-fd-muted/50 px-4 py-3 text-sm text-fd-foreground"
        aria-live="polite"
      >
        {direction === "up" && (
          <GitCommitHorizontal
            className="size-5 shrink-0 text-fd-muted-foreground"
            aria-hidden="true"
          />
        )}
        {active?.description}
      </div>
    </div>
  )
}
