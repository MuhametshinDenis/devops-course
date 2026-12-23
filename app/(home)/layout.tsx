import { baseOptions } from "@/lib/layout.shared"
import { HomeLayout } from "fumadocs-ui/layouts/home"
import { landingNavigation } from "./landing-navigation"
import styles from "./landing.module.css"

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <HomeLayout
      {...baseOptions()}
      className={styles.landing}
      links={landingNavigation}
    >
      {children}
    </HomeLayout>
  )
}
