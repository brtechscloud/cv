# Cosmin-Mihai Bratianu · Software engineering CV

[**English**](https://cv.brtechs.ro/en/) · [**Română**](https://cv.brtechs.ro/ro/)　 /　 [PDF in English](https://cv.brtechs.ro/cv/cosmin-mihai-bratianu-cv-en.pdf) · [PDF în română](https://cv.brtechs.ro/cv/cosmin-mihai-bratianu-cv-ro.pdf)

[![Preview of Cosmin-Mihai Bratianu’s CV, with links to both languages and PDF downloads](docs/preview.png)](https://cv.brtechs.ro/)

## One CV, two formats

Astro renders the English and Romanian pages as static HTML. The [résumé component](src/components/Resume.astro) also supplies the print layout, so a change to an experience entry reaches both the website and the next PDF export.

- **Web** — The layout adapts to narrow screens. Readers can switch languages, navigate sections and download the CV with JavaScript disabled.
- **PDF** — Playwright waits for the portrait and local fonts, then prints each language as a tagged A4 document. Contact details remain selectable and links stay clickable.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:4321/en/](http://localhost:4321/en/) or [localhost:4321/ro/](http://localhost:4321/ro/). Edit [professional experience and skills](src/data/cv.ts), [contact details](src/data/profile.json) or [interface labels](src/data/ui.ts).

### Build the site and PDFs

Install Chromium once, then build. On a fresh checkout, this also creates the downloads used by the local development server.

```sh
npx playwright install --only-shell chromium
npm run check
npm run build
npm run preview
```

Commit the source changes only. The npm `prebuild` hook runs the [export script](scripts/generate-cv-pdfs.mjs) before Astro copies the downloads into `dist/`. The script starts a temporary local server, prints both languages and writes copies to `public/cv/` and `output/pdf/`. Both directories are ignored by Git. Run `npm run cv:pdf` to refresh only the downloads.

CI uses an [independent PDF reader](scripts/check-cv-pdfs.py) to check page count, A4 dimensions, selectable contact text, the language of the education section and clickable profile links. To repeat the checks locally after building, install `pypdf==6.21.4` in a Python environment and run `python scripts/check-cv-pdfs.py`.

### Codex activity

The [profile snapshot](src/data/codex.json) lists approved handles and their verified lifetime token counts. The website and PDFs calculate the same approximate total from rounded values. Handles without a reading stay hidden. [ChatGPT requires sign-in](https://help.openai.com/en/articles/20001539-shareable-profiles-in-chatgpt) to view profile activity.

The [importer](scripts/sync-codex.mjs) checks the public BRTECHS Crawler feed during CI. It accepts newer checks for approved handles and rejects duplicates or decreasing counts. If the feed is unavailable, the build uses the committed snapshot. Run `npm run codex:sync` to import available updates locally, review the data file and commit it to refresh the fallback. No ChatGPT credentials are used by the build.

## Publishing

[![Publish CV](https://github.com/brtechscloud/cv/actions/workflows/publish.yml/badge.svg?branch=main)](https://github.com/brtechscloud/cv/actions/workflows/publish.yml)

[GitHub Actions](.github/workflows/publish.yml) installs Chromium, regenerates both PDFs and checks the result for pull requests and pushes to `main`. **Every push to `main` publishes automatically** once the build and PDF checks pass. The publish job uploads only `dist/` to the `brtechs-cv` Cloudflare Pages project. A separate job checks both live language routes and compares the downloaded PDFs byte for byte with the build artifact.

The `production` environment accepts deployments from `main` only. Its `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` secrets are available only to the upload step.

- **Verify** the current release without deploying by [running the workflow](https://github.com/brtechscloud/cv/actions/workflows/publish.yml) on `main` with `verify_only` enabled. Independent prints have different timestamps, so this check compares page dimensions, text and link targets.
- **Pause** deployments by setting the repository variable `PAGES_PUBLISH_ENABLED` to `false`. Builds continue. Set it back to `true` to resume on the next push.
- **Roll back** by reverting the change on `main`. The same checks and deployment steps run for the revert.

## Credits

The LinkedIn, GitHub and OpenAI icons come from [Font Awesome Free](https://fontawesome.com/) by Fonticons, Inc. under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
