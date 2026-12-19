<div align="center">

# Parsa | Portfolio

A personal portfolio with a terminal-inspired look and a day/night mountain scene.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)

**Live site:** coming soon <!-- replace with the Netlify URL after deploying -->

</div>

## Screenshots

### Desktop

<table>
  <tr>
    <th width="50%">Dark</th>
    <th width="50%">Light</th>
  </tr>
  <tr>
    <td><img src="docs/screenshots/desktop-dark.png" alt="Desktop view, dark theme"></td>
    <td><img src="docs/screenshots/desktop-light.png" alt="Desktop view, light theme"></td>
  </tr>
</table>

### Mobile

<table>
  <tr>
    <th width="50%">Dark</th>
    <th width="50%">Light</th>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/mobile-dark.png" alt="Mobile view, dark theme" width="260"></td>
    <td align="center"><img src="docs/screenshots/mobile-light.png" alt="Mobile view, light theme" width="260"></td>
  </tr>
</table>

## About

This is the portfolio website of Parsa, a junior front-end developer. It is built to be small, fast and easy to maintain, following the KISS, YAGNI and single-responsibility principles.

## Features

- **Day and night themes:** one click switches the whole palette, and the mountain scene changes from moon and stars to sun and clouds
- **Responsive:** designed mobile-first and tested from phones to wide desktops
- **Smooth navigation:** the navbar links scroll smoothly to each section, with reduced-motion support
- **Content in one place:** texts, skills and projects live in a single JSON file
- **Accessible basics:** semantic HTML, keyboard-friendly controls and labelled graphics

## Tech stack

| Tool | Purpose |
| --- | --- |
| [React 19](https://react.dev/) | UI components |
| [Vite 8](https://vite.dev/) | Dev server and build tool |
| [Tailwind CSS v4](https://tailwindcss.com/) | Styling, with theme tokens as CSS variables |
| [Fontsource](https://fontsource.org/) | Self-hosted JetBrains Mono and Space Grotesk fonts |
| [Oxlint](https://oxc.rs/docs/guide/usage/linter) | Linting |
| [Prettier](https://prettier.io/) | Formatting, with `prettier-plugin-tailwindcss` for class order |
| [Netlify](https://www.netlify.com/) | Hosting |

## Getting started

Requirements: Node.js 20.19 or newer, and npm.

```bash
git clone https://github.com/Parsahasanzadeh/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Open the local address printed in the terminal (usually `http://localhost:5173`).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check the code with Oxlint |

## Project structure

```
src/
├── Components/        # Reusable UI pieces
│   ├── Container/
│   ├── Hero/
│   ├── MountainScene/
│   ├── Navbar/
│   ├── ProjectCard/
│   ├── SectionHeading/
│   └── ToggleTheme/
├── Context/
│   └── ThemeContext/  # Theme context and provider
├── Hooks/
│   └── useTheme.jsx   # Theme state and persistence
├── sections/          # Page sections
│   ├── Header/
│   ├── About/
│   ├── Projects/
│   ├── SkillsList/
│   ├── Contact/
│   └── Footer/
├── data/
│   └── content.json   # Texts, skills and projects
├── assets/images/
├── index.css          # Tailwind setup and theme tokens
├── main.jsx
└── App.jsx
```

## How the theme works

Colors are defined as CSS variables for each theme (`night` and `day`) in `src/index.css`, then mapped to Tailwind utilities such as `bg-card` and `text-ink`. The `useTheme` hook sets the `data-theme` attribute on the `<html>` element, and a React context shares the current theme with the components that need it. Switching themes only swaps the variables, so no component needs theme-specific classes.

## Editing the content

Texts, skills and projects are stored in `src/data/content.json`. Update that file and the sections will reflect the changes.

## Deployment

The project is set up to deploy on Netlify from the `main` branch.

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Publish directory | `dist` |

## Workflow

- `main`: production branch
- `develop`: integration branch, the default branch for pull requests
- Feature branches (`feat/...`, `fix/...`, `chore/...`) are merged through pull requests
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/)

## Contact

- Email: [parsahasanzad.dev@gmail.com](mailto:parsahasanzad.dev@gmail.com)
- GitHub: [@Parsahasanzadeh](https://github.com/Parsahasanzadeh)
