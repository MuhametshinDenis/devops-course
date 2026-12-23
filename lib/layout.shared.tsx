import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared"
import { appName, gitConfig } from "./shared"
import Image from "next/image"
import { withBasePath } from "./site-path"

function SiteLogo() {
  return (
    <div className="cursor-pointer flex gap-2 items-center">
      <Image
        src={withBasePath("/logo.svg")}
        alt={appName}
        width={24}
        height={24}
        className="object-contain"
      />

      <span className="text-base font-bold tracking-tight">
        Курс <span className="text-fd-primary">Devops</span>
      </span>
    </div>
  )
}

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <SiteLogo />,
      transparentMode: "top",
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  }
}
