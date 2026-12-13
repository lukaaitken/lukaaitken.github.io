# Luka Aitken: Portfolio

My personal portfolio website, with projects, an about page, my resume, and a contact form.

**Live site:** https://lukaaitken.github.io/

## Features

- **Home:** a short introduction with quick links
- **Projects:** a card grid with tags and links
- **About:** a short bio and the tools I use
- **Resume:** experience and education timelines, plus a PDF download
- **Contact:** a validated form that opens your email app with the message filled in (no backend needed)
- Dark theme, responsive layout, and a mobile slide-out menu with a floating nav on desktop
- Automatic deployment to GitHub Pages on every push to `main`

## Tech Stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/) components
- [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) for form validation
- [Lucide](https://lucide.dev/) icons

## Getting Started

You'll need [Node.js](https://nodejs.org/) 20.19+ or 22.12+.

```bash
# Clone the repo
git clone https://github.com/lukaaitken/lukaaitken.github.io.git
cd lukaaitken.github.io

# Install dependencies
npm install

# Start the dev server (usually http://localhost:5173)
npm run dev
```

### Other scripts

| Command           | What it does                               |
| ----------------- | ------------------------------------------ |
| `npm run dev`     | Start the local dev server                 |
| `npm run build`   | Type-check and build for production (`dist/`) |
| `npm run preview` | Preview the production build locally       |
| `npm run lint`    | Run ESLint                                 |

## Customizing the Content

Almost everything on the site is driven by one file: **`src/constants/index.tsx`**.

- `profile`: name, role, tagline, bio, email, and resume link
- `projectsData`: the project cards
- `experience` and `education`: the resume timelines
- `tools`: the tools shown on the About section
- `navLinks` and `socialLinks`: navigation and social links

## Project Structure

```
├── .github/workflows/deploy.yml   # Build and deploy to GitHub Pages
├── public/                        # Static assets (avatar, images, resume PDF)
└── src/
    ├── components/                # Page sections, menus, and shadcn/ui components
    ├── constants/index.tsx        # Site content (edit this!)
    ├── types/                     # TypeScript types
    ├── App.tsx                    # Page layout
    ├── main.tsx                   # App entry point
    └── index.css                  # Tailwind setup and theme
```

## License

Licensed under the [Apache License 2.0](LICENSE).