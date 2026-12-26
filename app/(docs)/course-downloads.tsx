"use client"

import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/cn"
import { Menu } from "@base-ui/react/menu"
import { ChevronUp, FileDown } from "lucide-react"
import styles from "./sidebar.module.css"

export function CourseDownloads() {
  return (
    <div className={styles.downloads}>
      <Menu.Root>
        <Menu.Trigger
          openOnHover
          delay={100}
          closeDelay={180}
          className={cn(
            buttonVariants({ variant: "outline" }),
            "w-full gap-2 rounded-lg border-fd-border data-popup-open:bg-fd-accent"
          )}
        >
          <FileDown aria-hidden="true" className="size-4" />
          Скачать курс
          <ChevronUp aria-hidden="true" className="ms-auto size-4" />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner side="top" sideOffset={6} className="z-50">
            <Menu.Popup className="w-(--anchor-width) rounded-xl border border-fd-border bg-fd-popover p-1 text-sm text-fd-popover-foreground shadow-lg outline-hidden">
              <Menu.Item
                disabled
                className="cursor-default rounded-lg px-3 py-2"
              >
                Скачать Word
              </Menu.Item>
              <Menu.Item
                disabled
                className="cursor-default rounded-lg px-3 py-2"
              >
                Скачать PDF
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
    </div>
  )
}
