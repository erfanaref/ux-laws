# UX Laws

[Open the guide](https://erfanaref.github.io/ux-laws/)

Explore 11 UI and UX concepts through paired examples. Try choosing a shoe size, editing a delivery address, or submitting a sample form. Each example explains how the design affects the task and what that means for the product.

Use the sidebar or the left and right arrow keys to change concepts. **Copy link** shares the current lesson. The demos run in the browser. They do not place orders, send email, or store form data. The guide remembers your theme on this device.

## Concepts

| Concept | What the example shows |
| --- | --- |
| [Affordances & Signifiers](https://erfanaref.github.io/ux-laws/#affordances) | A size picker lets shoppers choose a size. Outlines, highlights, and strikeouts show what’s available, selected, or sold out. |
| [Visual Hierarchy](https://erfanaref.github.io/ux-laws/#visual-hierarchy) | Bold station names and a right-aligned fare help travelers spot the route and price first. |
| [Grids, Layouts & Spacing](https://erfanaref.github.io/ux-laws/#layout) | Aligned fields and consistent gaps make it clear which label belongs to each part of a delivery address. |
| [Typography & Font Sizing](https://erfanaref.github.io/ux-laws/#typography) | Type size, letter spacing, and line height help readers scan a trail guide and follow the text. |
| [Color Theory](https://erfanaref.github.io/ux-laws/#color) | Consistent colors, icons, and labels help staff distinguish paid, pending, and failed orders. |
| [Dark Mode](https://erfanaref.github.io/ux-laws/#dark-mode) | Lighter surfaces and a muted highlight separate the file list from its background and mark the selected file. |
| [Shadows](https://erfanaref.github.io/ux-laws/#shadows) | A soft shadow makes a menu appear above a project list while keeping nearby rows visible. |
| [Icons & Buttons](https://erfanaref.github.io/ux-laws/#buttons) | Balanced icons, padding, and contrast make Save easy to find and distinguish from Cancel. |
| [Feedback & States](https://erfanaref.github.io/ux-laws/#feedback) | A signup form shows when to correct an address, wait for a response, or consider the task complete. |
| [Micro Interactions](https://erfanaref.github.io/ux-laws/#micro-interactions) | A brief confirmation beside a discount code tells shoppers the code is ready to paste. |
| [Overlays](https://erfanaref.github.io/ux-laws/#overlays) | A gradient darkens the photo behind a caption so travelers can read trip details without losing sight of the landscape. |

## Agent skill

The [UX Laws skill](skills/ux-laws/SKILL.md) gives coding agents practical checks for all 11 concepts. This repository’s [AGENTS.md](AGENTS.md) points agents to it for UI work.

To use it in another project, copy the `skills/ux-laws` folder into your agent’s skills directory. For agents that read project instructions, you can also link to `SKILL.md` from those instructions.

Example prompt

> Use the UX Laws skill to review our checkout form. Identify where shoppers could make a mistake, explain the impact, and suggest a fix for each issue.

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

## Acknowledgment

Thanks to [Kole Jain](https://www.youtube.com/@kolejain) for [Every UI/UX Concept Explained in Under 10 Minutes](https://youtu.be/EcbgbKtOELY?si=FCYhGkV_HnYnYlNp). The video inspired the 11 lessons in this guide.

## License

UX Laws is available under the [MIT License](LICENSE).
