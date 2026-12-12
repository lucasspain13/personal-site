# lucas-spain.com

Lucas Spain is a Staff Software Engineer at John Deere. His portfolio covers Dealer Assistant,
Unified Dealer Assistant, Build & Price, and the tools and infrastructure teams use to deploy agents.
[Visit the portfolio](https://lucas-spain.com/).

The site is a single SvelteKit route prerendered by `@sveltejs/adapter-static`.

## Development

Use Node.js 22 to match the release workflow.

```bash
npm ci
npm run dev        # start the dev server
```

## Build

```bash
npm run build      # prerender to ./build
npm run preview    # serve the production build locally
```

## Checks

```bash
npm run check      # svelte-check (type checking)
npm run lint       # prettier + eslint
npm run format     # prettier --write
```

## Tests

```bash
npx playwright install chromium
npm run test:unit         # Vitest — actions and components (jsdom)
npm run test:integration  # Playwright — builds and tests the real site
npm test                  # both
```

Unit tests live alongside the code they cover. Browser tests in `tests/` exercise the
prerendered site, including project filtering, keyboard and touch navigation, theme
persistence, contact validation, and older section links.

To run the browser tests with WebKit too, install it with `npx playwright install webkit`
and run `npm run test:integration -- --browser=webkit`.

## Structure

`src/routes/+page.svelte` assembles the home page. `src/lib/content.ts` defines profile,
project, and experience content. `src/app.css` defines the shared styles and theme tokens.
An inline script in `src/app.html` applies the visitor’s theme preference before paint.

The contact form posts to FormSubmit and returns to `/?success=true#contact` after submission.
The tests exercise validation and the return page locally. [FormSubmit](https://formsubmit.co/).

## Deployment

The Release and Deploy workflow runs on pushes to `main`. A release-triggering Conventional
Commit such as `feat` or `fix` prompts semantic-release to invoke `scripts/deploy.sh`. The
script publishes the static build to S3 and invalidates the changed paths in CloudFront.
