# Contributing to QuickLook Docs

Thank you for your interest in contributing! This guide will help you get started.

---

## 📋 Table of Contents

- [Getting Started](#-getting-started)
- [Development Setup](#-development-setup)
- [Where to Make Changes](#-where-to-make-changes)
- [Before You Open a Pull Request](#-before-you-open-a-pull-request)
- [Submitting a Pull Request](#-submitting-a-pull-request)
- [Issue Templates](#-issue-templates)
- [Code Style](#-code-style)

---

## 🚀 Getting Started

1. **Fork** the repository
2. **Clone** your fork
   ```bash
   git clone https://github.com/adnan-bhaldar/QuickLook-Website.git
   cd QuickLook-Website
   ```
3. **Install** dependencies
   ```bash
   npm install
   ```
4. **Start** the dev server
   ```bash
   npm run docs:dev
   ```

---

## 🛠️ Development Setup

| Requirement | Version        |
| ----------- | -------------- |
| Node.js     | 20.x or higher |
| npm         | 9.x or higher  |

The site runs on **VitePress 1.6** + **Vue 3** + **Tailwind CSS v4**. Hot reload is on while the dev server runs.

New to the project? Read [file-structure.md](file-structure.md) first. It explains every folder and has a "Where do I change…" table.

---

## ✏️ Where to Make Changes

| You want to change                                                    | Edit                                                                |
| --------------------------------------------------------------------- | ------------------------------------------------------------------- |
| Text on a docs page                                                   | The `.md` files in `docs/guide`, `docs/features`, `docs/resources`  |
| Home page headline or feature card text                               | `docs/index.md`                                                     |
| Lists: plugins, file types, shortcuts, install steps, home page lists | `docs/.vitepress/theme/data/`                                       |
| How something looks or is laid out                                    | `docs/.vitepress/theme/components/` (home page: `components/home/`) |
| Behaviour (keys, scrolling, GitHub data)                              | `docs/.vitepress/theme/composables/`                                |
| Colours, fonts, header, search, mobile menu                           | `docs/.vitepress/theme/custom.css`                                  |
| Navigation, sidebar, SEO                                              | `docs/.vitepress/config.ts`                                         |

Please keep changes focused — one fix or feature per PR.

---

## ✅ Before You Open a Pull Request

1. Build the site and make sure it finishes without errors
   ```bash
   npm run docs:build
   ```
2. Look at your change in the preview
   ```bash
   npm run docs:preview
   ```
3. Check **light and dark** themes, and a **phone-width** window (about 390px wide)
4. If you touched animations, check that the page still works with "reduce motion" turned on in your system settings

---

## 📬 Submitting a Pull Request

1. Create a new branch from `main`
   ```bash
   git checkout -b fix/your-fix-name
   ```
2. Make your changes and commit
   ```bash
   git add .
   git commit -m "fix: describe your change"
   ```
3. Push to your fork
   ```bash
   git push origin fix/your-fix-name
   ```
4. Open a Pull Request against `main` and fill in the PR template

---

## 🐛 Issue Templates

Use the appropriate template when opening an issue:

| Type               | Template                                                                                                        |
| ------------------ | --------------------------------------------------------------------------------------------------------------- |
| 🐛 Bug report      | [bug_report.md](https://github.com/adnan-bhaldar/QuickLook-Website/issues/new?template=bug_report.md)           |
| 💡 Feature request | [feature_request.md](https://github.com/adnan-bhaldar/QuickLook-Website/issues/new?template=feature_request.md) |
| 🎨 UI improvement  | [ui_improvement.md](https://github.com/adnan-bhaldar/QuickLook-Website/issues/new?template=ui_improvement.md)   |

---

## 🎨 Code Style

- Use the VitePress and `--ql-*` CSS variables from `custom.css` instead of hardcoded colours
- Keep each `.vue` file small. Put long lists in `data/` and logic in `composables/`
- One component, one job. A page section gets its own file
- Styles used by one component go in its `<style scoped>`; styles shared by several go in `custom.css`
- Use `onMounted` for any browser API (`document`, `window`), because pages are rendered on the server first
- Respect "reduce motion": new animations must not break the page without them
- Commit messages follow the format `type: short description`
  - `feat:` new feature
  - `fix:` bug fix
  - `style:` CSS/design changes
  - `docs:` content or README changes
  - `refactor:` code restructure
