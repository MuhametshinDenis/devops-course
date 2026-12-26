![Баннер курса DevOps](./assets/banner.png)

Это русскоязычный курс для студентов, которые впервые работают с Linux-серверами, развёртыванием и автоматизацией. В лабораторных работах вы развернёте [MiniMarket](https://github.com/MuhametshinDenis/devops-course-project-01), учебный интернет-магазин, и последовательно настроите его инфраструктуру: от ручного запуска на виртуальной машине до развёртывания в Kubernetes.

В этом репозитории находятся сайт курса и материалы лабораторных. Сайт построен на Next.js и Fumadocs, уроки написаны в MDX.

## Программа курса

| №   | Лабораторная работа                  | Инструменты и темы                                         |
| --- | ------------------------------------ | ---------------------------------------------------------- |
| 1   | Первое развёртывание приложения      | VirtualBox, Ubuntu Server, SSH, PostgreSQL, systemd, Nginx |
| 2   | Git и основы CI/CD                   | Git, GitHub, GitHub Actions                                |
| 3   | Знакомство с облачными платформами   | Vercel, Supabase                                           |
| 4   | Docker и контейнеризация             | Dockerfile, Docker Compose, тома                           |
| 5   | Автоматизация сборки и развёртывания | GitHub Actions, GHCR, откат релиза                         |
| 6   | Автоматизация инфраструктуры         | Ansible, inventory, playbooks                              |
| 7   | Kubernetes и оркестрация контейнеров | K3s, kubectl, Ingress                                      |

Начните с [главы о первом развёртывании](./content/docs/course/first-app-deployment/index.mdx). Полный перечень тем и ожидаемых результатов есть в [плане курса](./COURSE_PLAN.md).

## Локальный запуск сайта

Рекомендуемое окружение: Node.js 24 и pnpm 12. В корне репозитория выполните:

```bash
pnpm install --frozen-lockfile
pnpm dev
```

Откройте [лендинг](http://localhost:3000), [материалы курса](http://localhost:3000/course) или [справочник](http://localhost:3000/reference).

## Структура репозитория

| Путь                             | Назначение                                                    |
| -------------------------------- | ------------------------------------------------------------- |
| [content/docs/](./content/docs/) | Уроки в MDX и файлы `meta.json`, задающие порядок страниц     |
| [app/](./app/)                   | Лендинг, страницы документации и поиск                        |
| [public/](./public/)             | Изображения для сайта и уроков                                |
| [assets/](./assets/)             | Изображения для оформления репозитория, включая баннер README |

Правила оформления уроков и изображений описаны в [AGENTS.md](./AGENTS.md).

## Проверки и сборка

```bash
pnpm types:check
pnpm lint
pnpm build
```

Команды проверяют типы TypeScript, запускают линтер и собирают сайт для запуска через `pnpm start`.

## Публикация на GitHub Pages

В настройках репозитория откройте **Settings → Pages → Build and deployment** и выберите **GitHub Actions** в поле **Source**. [Инструкция GitHub](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

Пайплайн [Deploy documentation to GitHub Pages](./.github/workflows/deploy-pages.yml) запускается при обновлении ветки `main` или вручную из вкладки **Actions**. Он собирает статический сайт в `out/` и публикует его по адресу, указанному в результате задания **deploy**.

Чтобы проверить статическую сборку локально с префиксом репозитория, выполните:

```bash
PAGES_EXPORT=true NEXT_PUBLIC_BASE_PATH=/devops-course pnpm build --webpack
```
