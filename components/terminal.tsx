import type { ReactNode } from "react"
import styles from "./terminal.module.css"

interface TerminalProps {
  children: ReactNode
  output?: string
}

export function Terminal({ children, output }: TerminalProps) {
  return (
    <div className={styles.terminal}>
      {children}
      {output && (
        <div className="border-t border-fd-border bg-fd-muted/50 px-4 py-3">
          <div className="mb-1.5 text-xs font-medium text-fd-muted-foreground">
            Пример вывода
          </div>
          <pre className="m-0 overflow-x-auto bg-transparent p-0 font-mono text-[0.8125rem] leading-6 text-fd-foreground">
            {output}
          </pre>
        </div>
      )}
    </div>
  )
}
