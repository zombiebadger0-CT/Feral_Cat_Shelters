# Connecticut Cat Shelters

A page to help distribute feral cat shelters in CT. Built with [Docusaurus](https://docusaurus.io/) and hosted on GitHub Pages.

## Tools used

### Build the site

| Tool | How this project uses it |
|---|---|
| [Docusaurus](https://docusaurus.io/) 3 | Builds the site. Site settings, the pickup hub list, and contact details are in `docusaurus.config.js`. |
| [React](https://react.dev/) 19 | Each page in `src/pages/` is a React file. Shared parts, such as the email buttons, are in `src/components/`. |
| CSS modules | Each page has its own `.module.css` file. Site-wide colors are in `src/css/custom.css`. |
| [Node.js](https://nodejs.org/) 24 and npm | npm installs the packages and runs the commands in [Local development](#local-development). |

### Host the site and email

| Tool | How this project uses it |
|---|---|
| GitHub | Stores the code and its history, and runs pull request reviews. |
| GitHub Pages | Hosts the live site. |
| GitHub Actions | Builds and publishes the site on every push to `main`, and runs the [pull request checks](#pull-request-checks). |
| Cloudflare | Manages the `ctcatshelters.org` domain and its DNS records. Cloudflare Email Routing forwards each hub address, such as `glastonbury@ctcatshelters.org`, to the volunteer who runs that hub. |
| Gmail | Volunteers read hub email in Gmail, and can reply from the hub address. |

### Check quality

| Tool | How this project uses it |
|---|---|
| [cspell](https://cspell.org/) | Checks spelling. |
| [Vale](https://vale.sh/) | Checks writing style against the Google developer documentation style guide. |
| [lychee](https://lychee.cli.rs/) | Checks that every link works. |
| [pa11y-ci](https://github.com/pa11y/pa11y-ci) | Checks accessibility against WCAG 2 level AA. |
| [action-semantic-pull-request](https://github.com/amannn/action-semantic-pull-request) | Checks that pull request titles follow Conventional Commits. |
| Dependabot | Opens weekly pull requests to update npm packages and GitHub Actions. |

For details on each check, see [Pull request checks](#pull-request-checks).

### Services the site links to

| Service | How this project uses it |
|---|---|
| Facebook, WhatsApp, and text message | General contact options for visitors who have no hub nearby or aren't sure which hub to use. |
| Amazon wish list | Lets people buy shelter materials to donate. Linked from the Donate Materials page. |
| PDF files in `static/files/` | The shelter setup guide and the donation flyer, linked from the Download Instructions page. |

## Local development

```bash
npm install      # needs Node.js 24 or later
npm start        # dev server at http://localhost:3000/
npm run build    # production build into ./build
npm run serve    # preview the production build
```

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
In the repo settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

## Pull request checks

Every pull request into `main` runs these checks. They must pass before the pull request can merge.

| Check | What it does | Workflow |
|---|---|---|
| Conventional Commits title | The PR title must look like `type: description`, for example `docs: add Glastonbury hub email`. Allowed types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`. | `.github/workflows/pr-title.yml` |
| Build site | Builds the site. Fails on broken links between pages. | `.github/workflows/pr-checks.yml` |
| Spelling (cspell) | Checks spelling in `src/`, `README.md`, and `docusaurus.config.js`. | `.github/workflows/pr-checks.yml` |
| Style (Vale) | Checks the built pages and README against the Google developer documentation style guide. Only errors fail the check, but warnings and suggestions show in the log too. | `.github/workflows/pr-checks.yml` |
| Links (lychee) | Checks that every link in the built site works. Also runs every Monday to catch links that other sites broke. | `.github/workflows/pr-checks.yml` |
| Accessibility (pa11y) | Tests every page against WCAG 2 level AA, for example color contrast, image alt text, and button labels. Settings are in `.pa11yci.json`. | `.github/workflows/pr-checks.yml` |
| Image sizes | Fails if any image in `static/` or `src/` is over 500 KB. Save photos as JPEG or WebP, not PNG. | `.github/workflows/pr-checks.yml` |

Dependabot (`.github/dependabot.yml`) opens pull requests every week to update npm packages and GitHub Actions. They go through the same checks.

Pull requests are squash-merged, so the PR title becomes the commit message on `main`.

### Run the checks on your computer

```bash
npm run lint:spelling   # spelling
npm run build           # build, and check links between pages
npm run lint:style      # style; needs Vale installed (https://vale.sh/docs/install), then run `vale sync` once
```

### Fix a spelling failure

If cspell flags a word that is spelled correctly (a town name, for example), add it to `.github/project-words.txt`, one word per line.
For Vale, add accepted terms to `.vale/styles/config/vocabularies/Project/accept.txt`.

## Color palette

| Name | Hex | Use |
|---|---|---|
| Snowfall | `#F5F6F3` | Primary background |
| Shelter Navy | `#24334D` | Headings, navigation, footer |
| Evergreen | `#405B4B` | Buttons, links, calls to action |
| Winter Sky | `#AFC2D1` | Decorative accents, backgrounds |
| Shelter Silver | `#A9AAA6` | Borders, dividers, details |
| Winter Earth | `#6C5743` | Secondary headings, warm accents |

Defined as CSS variables in `src/css/custom.css`.
