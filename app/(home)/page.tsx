import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/cn"
import { appName, courseRoute } from "@/lib/shared"
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  Braces,
  Cloud,
  Container,
  GitBranch,
  Network,
  Server,
  Terminal,
  Workflow,
} from "lucide-react"
import Link from "next/link"
import { landingNavigation } from "./landing-navigation"
import styles from "./landing.module.css"

const firstLabUrl = `${courseRoute}/first-app-deployment`

const publishedMaterials = [
  { title: "Все материалы", href: courseRoute },
  { title: "Первое развёртывание", href: firstLabUrl },
  { title: "Подготовка VirtualBox", href: `${firstLabUrl}/virtualbox` },
  {
    title: "Установка Ubuntu Server",
    href: `${firstLabUrl}/install-ubuntu-server`,
  },
]

const footerLinkClass =
  "rounded-sm transition-colors hover:text-fd-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fd-ring"
const primaryAction = cn(
  buttonVariants({ variant: "primary" }),
  "min-h-11 gap-2 rounded-lg px-4 font-semibold text-emerald-950"
)

const modules = [
  {
    title: "Первое развёртывание приложения",
    icon: Server,
    tools: ["VirtualBox", "Ubuntu Server", "SSH"],
    outcome:
      "Запустите приложение на виртуальной машине и откройте к нему доступ по сети.",
    href: firstLabUrl,
  },
  {
    title: "Git и основы CI/CD",
    icon: GitBranch,
    tools: ["Git", "GitHub", "GitHub Actions"],
    outcome:
      "Создадите ветку для своей задачи, откроете Pull Request и настроите автоматический запуск тестов.",
  },
  {
    title: "Знакомство с облачными платформами",
    icon: Cloud,
    tools: ["Vercel", "Supabase", "PostgreSQL"],
    outcome:
      "Развернёте приложение из Git-репозитория на Vercel и подключите базу данных Supabase.",
  },
  {
    title: "Docker и контейнеризация",
    icon: Container,
    tools: ["Dockerfile", "Docker Compose", "Docker Volumes"],
    outcome:
      "Упакуете приложение и PostgreSQL в отдельные контейнеры и запустите их через Docker Compose.",
  },
  {
    title: "Автоматизация сборки и развёртывания",
    icon: Workflow,
    tools: ["GitHub Actions", "GHCR", "SSH"],
    outcome:
      "Настроите сборку и публикацию Docker-образа, деплой на сервер и откат версии.",
  },
  {
    title: "Автоматизация инфраструктуры с Ansible",
    icon: Terminal,
    tools: ["Ansible", "Inventory", "Playbooks"],
    outcome:
      "Напишете playbook, который подготовит удалённый сервер и установит Docker.",
  },
  {
    title: "Kubernetes и оркестрация контейнеров",
    icon: Network,
    tools: ["K3s", "kubectl", "Ingress"],
    outcome:
      "Развернёте приложение в кластере K3s, настроите к нему доступ и масштабируете его.",
  },
]

const developmentCycle = [
  {
    icon: GitBranch,
    title: "Изменения проходят ревью",
    detail:
      "Работаете в отдельной ветке и предлагаете изменения через Pull Request. История Git помогает понять, что изменилось и в какой версии.",
  },
  {
    icon: Workflow,
    title: "Проверки запускаются автоматически",
    detail:
      "GitHub Actions запускает тесты при изменении кода. Пайплайн собирает версионированный Docker-образ и публикует его в GitHub Container Registry.",
  },
  {
    icon: Container,
    title: "Среду можно воспроизвести",
    detail:
      "Docker Compose описывает приложение, базу данных и их настройки. Ansible переносит подготовку сервера из ручных команд в повторяемый playbook.",
  },
  {
    icon: Network,
    title: "Релизы можно обновлять и откатывать",
    detail:
      "Развёртываете конкретную версию образа, проверяете доступность приложения и возвращаете предыдущую версию при сбое. В Kubernetes пробуете управление репликами.",
  },
]

const firstLabSteps = [
  {
    title: "Подготовьте виртуальную машину",
    detail:
      "Понадобятся VirtualBox и ISO-образ Ubuntu Server 24.04 LTS. Установите систему и настройте сеть виртуальной машины.",
  },
  {
    title: "Подключитесь к серверу",
    detail:
      "Войдите по SSH, установите зависимости и перенесите готовое приложение. Настройте переменные окружения для запуска.",
  },
  {
    title: "Проверьте результат",
    detail:
      "Запустите приложение и отправьте запрос с основной машины. Ответ API подтвердит, что приложение доступно извне виртуальной машины.",
  },
]

const terminalExamples = [
  { command: "ssh user@server", description: "# Вход на учебный сервер" },
  { command: "docker compose up -d", description: "# Запуск контейнеров" },
  { command: "kubectl get pods", description: "# Проверка подов в кластере" },
]

export default function HomePage() {
  return (
    <>
      <main className="flex-1">
        <section
          id="overview"
          aria-labelledby="course-title"
          className="relative isolate scroll-mt-24 overflow-hidden border-b border-fd-border"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_10%,var(--color-fd-primary),transparent_65%)] opacity-10"
          />
          <div
            aria-hidden="true"
            className={cn(
              styles.grid,
              "pointer-events-none absolute inset-0 -z-10 opacity-20"
            )}
          />
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-18 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-28">
            <div>
              <p className="mb-5 flex items-center gap-2 font-mono text-sm font-semibold text-fd-accent-foreground">
                <Braces aria-hidden="true" className="size-4 shrink-0" />
                Практический курс · {modules.length} лабораторных работ
              </p>
              <h1
                id="course-title"
                className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl xl:text-6xl"
              >
                DevOps от первого деплоя{" "}
                <span className="text-fd-accent-foreground">до Kubernetes</span>
              </h1>
              <p className="mt-6 max-w-lg text-base leading-7 text-pretty text-fd-muted-foreground sm:text-lg">
                Разверните учебное приложение с API и базой данных на
                Linux-сервере, а затем последовательно автоматизируйте его
                сборку, доставку и запуск.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={firstLabUrl} className={primaryAction}>
                  Начать первую работу
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <a
                  href="#modules"
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "min-h-11 gap-2 rounded-lg px-4"
                  )}
                >
                  Смотреть программу
                  <ArrowDown aria-hidden="true" className="size-4" />
                </a>
              </div>
            </div>

            <div className="min-w-0 overflow-hidden rounded-xl border border-emerald-900 bg-[#08130e] text-emerald-50 shadow-[0_0_64px_-28px_#10b98170]">
              <div className="flex items-center justify-between gap-4 border-b border-emerald-900 bg-emerald-950/40 px-4 py-3.5 sm:px-5">
                <span aria-hidden="true" className="flex gap-1.5">
                  <span className="size-2 rounded-full bg-emerald-800" />
                  <span className="size-2 rounded-full bg-emerald-700" />
                  <span className="size-2 rounded-full bg-emerald-500" />
                </span>
                <h2 className="font-mono text-xs text-emerald-200">
                  Команды из курса
                </h2>
                <Terminal
                  aria-hidden="true"
                  className="size-4 text-emerald-500"
                />
              </div>
              <ul className="divide-y divide-emerald-950 px-4 py-2 font-mono text-sm sm:px-5">
                {terminalExamples.map(({ command, description }) => (
                  <li key={command} className="py-3.5">
                    <p className="mb-1 text-xs text-emerald-300/75">
                      {description}
                    </p>
                    <p className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-emerald-400">
                        $
                      </span>
                      <code className="break-all">{command}</code>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section
          id="modules"
          aria-labelledby="modules-title"
          className="mx-auto max-w-6xl scroll-mt-24 px-6 py-16 sm:py-22"
        >
          <h2
            id="modules-title"
            className="text-3xl font-semibold tracking-tight sm:text-4xl"
          >
            Программа курса
          </h2>
          <p className="mt-3 max-w-2xl leading-7 text-fd-muted-foreground">
            Семь модулей по порядку. В каждом - лабораторная работа с конкретным
            результатом.
          </p>

          <ol className="mt-8 grid gap-4 md:grid-cols-2">
            {modules.map(
              ({ title, icon: Icon, tools, outcome, href }, index) => (
                <li
                  key={title}
                  className="flex flex-col items-start rounded-xl border border-fd-border bg-fd-card p-5 transition-colors hover:border-fd-ring/45 sm:p-6"
                >
                  <div className="mb-4 flex w-full items-center justify-between gap-3">
                    <p className="font-mono text-xs font-medium text-fd-accent-foreground">
                      Лабораторная {String(index + 1).padStart(2, "0")}
                    </p>
                    <Icon
                      aria-hidden="true"
                      className="size-5 shrink-0 text-fd-accent-foreground"
                    />
                  </div>

                  <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
                    {title}
                  </h3>
                  <p className="mt-2 mb-5 text-sm leading-6 text-fd-muted-foreground">
                    {outcome}
                  </p>

                  <ul
                    aria-label="Инструменты"
                    className="mt-auto flex flex-wrap gap-2"
                  >
                    {tools.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-md border border-fd-border bg-fd-muted px-2 py-1 font-mono text-xs text-fd-muted-foreground"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>

                  {href && (
                    <Link
                      href={href}
                      className={cn(
                        buttonVariants({ variant: "ghost" }),
                        "mt-3 -ms-2 gap-2 font-semibold text-fd-accent-foreground"
                      )}
                    >
                      Открыть лабораторную
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                  )}
                </li>
              )
            )}
          </ol>
        </section>

        <section
          id="project"
          aria-labelledby="project-title"
          className="scroll-mt-24 border-y border-fd-border bg-fd-muted/40"
        >
          <div className="mx-auto max-w-6xl px-6 py-16 sm:py-22">
            <ul className="mb-4 flex flex-wrap gap-2">
              <li className="inline-flex items-center gap-1.5 rounded-full border border-fd-ring/35 bg-fd-accent px-3 py-1 font-mono text-xs font-medium text-fd-accent-foreground">
                <Workflow aria-hidden="true" className="size-3.5" />
                CI/CD
              </li>
              <li className="inline-flex items-center gap-1.5 rounded-full border border-fd-border bg-fd-card px-3 py-1 font-mono text-xs font-medium text-fd-accent-foreground">
                <Terminal aria-hidden="true" className="size-3.5" />
                Автоматизация инфраструктуры
              </li>
            </ul>
            <h2
              id="project-title"
              className="text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              Как устроена современная разработка
            </h2>
            <p className="mt-3 max-w-3xl leading-7 text-fd-muted-foreground">
              DevOps связывает работу над кодом с тем, как приложение проверяют,
              доставляют и запускают. В семи лабораторных вы пройдёте этот цикл
              на готовом приложении с API и базой данных. Ручной запуск покажет,
              что нужно серверу, а следующие работы превратят эти действия в
              воспроизводимый процесс.
            </p>
            <ol className="mt-8 grid gap-px overflow-hidden rounded-xl border border-fd-border bg-fd-border md:grid-cols-2">
              {developmentCycle.map(({ icon: Icon, title, detail }) => (
                <li
                  key={title}
                  className="flex items-start gap-4 bg-fd-card p-5 sm:p-6"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-fd-border bg-fd-accent text-fd-accent-foreground">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-fd-muted-foreground">
                      {detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          id="start"
          aria-labelledby="start-title"
          className="mx-auto max-w-6xl scroll-mt-24 px-6 py-16 sm:py-22"
        >
          <div className="relative isolate grid gap-8 overflow-hidden rounded-xl border border-fd-border bg-fd-card p-6 sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            <div
              aria-hidden="true"
              className={cn(
                styles.grid,
                "pointer-events-none absolute inset-0 -z-10 opacity-15"
              )}
            />
            <div>
              <h2
                id="start-title"
                className="text-3xl font-semibold tracking-tight"
              >
                С чего начинается практика
              </h2>
              <p className="mt-3 max-w-xl leading-7 text-fd-muted-foreground">
                В первой лабораторной вы самостоятельно развернёте приложение на
                Linux. Настроите окружение и проверите, как запрос с вашего
                компьютера доходит до API. Этот запуск станет основой для работы
                с Docker и CI/CD.
              </p>
              <Link href={firstLabUrl} className={cn(primaryAction, "mt-6")}>
                Перейти к лабораторной
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <ol className="divide-y divide-fd-border rounded-lg border border-fd-border bg-fd-background/85 px-4 sm:px-5">
              {firstLabSteps.map(({ title, detail }, index) => (
                <li key={title} className="flex items-start gap-3 py-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 font-mono text-sm text-fd-accent-foreground"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-semibold">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-fd-muted-foreground">
                      {detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <footer className="border-t border-fd-border bg-fd-card/60">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-x-8 gap-y-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.05fr_0.75fr_1fr_1.2fr]">
            <div>
              <p className="flex items-center gap-2 font-semibold">
                <Terminal
                  aria-hidden="true"
                  className="size-5 text-fd-accent-foreground"
                />
                {appName}
              </p>
              <p className="mt-3 max-w-xs text-sm leading-6 text-fd-muted-foreground">
                Практика развёртывания приложений и автоматизации
                инфраструктуры.
              </p>
            </div>

            <nav aria-labelledby="footer-navigation">
              <h2 id="footer-navigation" className="text-sm font-semibold">
                Навигация
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-fd-muted-foreground">
                {landingNavigation.map(({ text, url }) => (
                  <li key={url}>
                    <a href={url} className={footerLinkClass}>
                      {text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-labelledby="footer-materials">
              <h2 id="footer-materials" className="text-sm font-semibold">
                Материалы курса
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-fd-muted-foreground">
                {publishedMaterials.map(({ title, href }) => (
                  <li key={href}>
                    <Link href={href} className={footerLinkClass}>
                      {title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div>
              <h2 className="text-sm font-semibold">Скоро в курсе</h2>
              <ul className="mt-3 space-y-2.5 text-sm text-fd-muted-foreground">
                {modules
                  .filter(({ href }) => !href)
                  .map(({ title }) => (
                    <li key={title}>{title}</li>
                  ))}
              </ul>
            </div>
          </div>

          <div className="flex justify-end border-t border-fd-border py-3">
            <a
              href="#overview"
              className={cn(
                buttonVariants({ variant: "ghost" }),
                "gap-2 text-fd-muted-foreground"
              )}
            >
              К началу страницы
              <ArrowUp aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
