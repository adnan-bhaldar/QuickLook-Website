# File Structure

A map of the QuickLook website repo. Everything you will normally edit is under `docs/`.

```
quicklook-website/
│
├── package.json                  # npm scripts and dependencies (VitePress, Tailwind, countup)
├── package-lock.json             # Exact dependency versions (commit this)
├── vercel.json                   # Vercel settings (clean URLs)
├── README.md                     # Project overview and quick start
├── CONTRIBUTING.md               # How to contribute
├── file-structure.md             # This file
│
├── .github/
│   ├── ISSUE_TEMPLATE/           # Bug report, feature request, UI improvement
│   ├── workflows/labeler.yml     # Adds labels to PRs automatically
│   ├── labeler.yml               # Which changed files get which label
│   └── PULL_REQUEST_TEMPLATE.md  # PR checklist
│
└── docs/
    │
    ├── index.md                  # Home page text (hero, feature cards) — design is in components/home/
    │
    ├── guide/                    # "Guide" sidebar section
    │   ├── introduction.md       # What QuickLook is and who it is for
    │   ├── installation.md       # Uses the InstallTabs component
    │   └── quick-start.md        # First preview, shortcuts, settings
    │
    ├── features/                 # "Features" sidebar section
    │   ├── overview.md           # Feature cards, comparison, shortcuts
    │   ├── file-support.md       # Uses the FormatTable component
    │   └── plugins.md            # Uses the PluginCard component
    │
    ├── resources/                # "Resources" sidebar section
    │   ├── changelog.md          # Uses ChangelogViewer (live from GitHub)
    │   ├── requirements.md       # System requirements
    │   └── troubleshooting.md    # Common problems and fixes
    │
    ├── public/                   # Served as-is from the site root
    │   ├── favicon.ico / favicon.webp / logo.webp
    │   ├── preview.webp          # The photo shown in the demo and cards
    │   ├── og-image.jpg          # Link preview image (1200x630)
    │   └── robots.txt
    │
    └── .vitepress/
        ├── config.ts             # Site config: title, nav, sidebar, head tags, SEO, sitemap
        │
        └── theme/
            ├── index.ts          # Theme entry: registers components and page transitions
            ├── Layout.vue        # Wraps the default layout and turns on the behaviours below
            ├── custom.css        # Design tokens, glass header, search, mobile menu, home styles
            ├── transitions.ts    # Smooth page-to-page fade (View Transitions API)
            │
            ├── components/       # Vue components used in pages
            │   ├── home/         # The home page, one file per section
            │   │   ├── HomeHero.vue      # Puts the sections below in order
            │   │   ├── HomeDemo.vue      # Headline, buttons, preview windows and Space key
            │   │   ├── HomeStats.vue     # Stats panel (wraps StatsBanner)
            │   │   ├── HomeFeatures.vue  # Feature cards
            │   │   ├── HomeSteps.vue     # "As simple as pressing Space"
            │   │   ├── HomeFormats.vue   # "Preview anything" chips
            │   │   └── HomeCta.vue       # Final download card
            │   ├── ChangelogViewer.vue   # Release notes from GitHub
            │   ├── DownloadButton.vue    # Downloads the latest .exe
            │   ├── FeatureGrid.vue       # Features overview cards
            │   ├── FormatTable.vue       # File type groups
            │   ├── InstallTabs.vue       # Store / GitHub / WinGet tabs
            │   ├── PluginCard.vue        # Plugin cards
            │   ├── SiteFooter.vue        # Floating footer pill (home page only)
            │   ├── ShortcutRow.vue       # Keyboard shortcut list
            │   └── StatsBanner.vue       # GitHub stars, forks, formats, price
            │
            ├── composables/      # Logic without a template (reusable "use..." functions)
            │   ├── fetchGithub.ts        # Cached GitHub requests (shared by the two below)
            │   ├── useRelease.ts         # Latest release and its .exe link
            │   ├── useRepoStats.ts       # Stars, forks, watchers
            │   ├── useReveal.ts          # Fade elements in as they scroll into view
            │   ├── useScrollParallax.ts  # Scroll distance for the floating windows
            │   ├── useSpaceToggle.ts     # Space key behaviour of the home demo
            │   ├── useHeaderScroll.ts    # Tighter header after scrolling
            │   ├── usePointerGlow.ts     # Soft highlight on cards under the pointer
            │   ├── useMenuDismiss.ts     # Phone menu closes on outside tap or Esc
            │   └── useThemeSwitch.ts     # Light/dark switch with the ring animation
            │
            └── data/             # Plain lists the components draw (edit wording here)
                ├── home.ts       # Home page lists (formats, steps, keys, plugins)
                ├── features.ts   # Features overview cards
                ├── formats.ts    # File type groups
                ├── plugins.ts    # Plugin cards
                ├── shortcuts.ts  # Keyboard shortcuts
                └── install.ts    # Install tab steps and commands
```

## Where do I change…

| I want to change                               | Edit                                                                   |
| ---------------------------------------------- | ---------------------------------------------------------------------- |
| Text on a docs page                            | The `.md` file in `docs/guide`, `docs/features` or `docs/resources`    |
| Home page headline, tagline, feature card text | `docs/index.md`                                                        |
| Home page wording in other sections            | `theme/data/home.ts`                                                   |
| Home page layout or design                     | The matching file in `theme/components/home/`                          |
| Plugins, file types, shortcuts, install steps  | The matching file in `theme/data/`                                     |
| Colours, fonts, header, search, mobile menu    | `theme/custom.css`                                                     |
| Navigation, sidebar, SEO tags                  | `docs/.vitepress/config.ts`                                            |
| Download or GitHub data behaviour              | `theme/composables/useRelease.ts`, `useRepoStats.ts`, `fetchGithub.ts` |

## Rules of thumb

- **Components** draw things, **composables** hold behaviour, **data** holds text and lists.
- Styles used by several components live in `custom.css`; styles for one component stay in its `<style scoped>`.
- Home page shared styles are in `custom.css` section 10 and are scoped under `.ql-home`.
