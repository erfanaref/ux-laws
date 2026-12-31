# UX Laws

[Open the guide](https://erfanaref.github.io/ux-laws/)

Explore 11 UI and UX concepts through paired examples. Try choosing a shoe size, editing a delivery address, or submitting a sample form. Each example explains how the design affects the task and what that means for the product.

Use the sidebar or the left and right arrow keys to change concepts. **Copy link** shares the current lesson. The demos run in the browser. They do not place orders, send email, or store form data. The guide remembers your theme on this device.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

## Check the production build

```sh
npm run build
npm run preview
```

The build checks TypeScript, then Vite writes static assets to `dist/`. Relative asset paths and hash links let the app work under the repository path on GitHub Pages.

## Publish

The [Pages workflow](.github/workflows/pages.yml) builds and deploys the site on pushes to `main`. To deploy a fork, select **GitHub Actions** under **Settings → Pages → Build and deployment** and run the workflow.

## Edit a lesson

Lesson copy and navigation order live in [concepts.ts](src/concepts.ts). The demos live in [examples.tsx](src/examples.tsx) with styles in [examples.css](src/examples.css). Keep the lesson ID stable so shared links keep working.
