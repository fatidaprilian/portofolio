# Personal Portfolio: Farid Eka Aprilian

Personal portfolio website for Farid Eka Aprilian (`faridekaaprilian.dev`), built as a single-page bilingual (`id` / `en`) application using Vue 3, Vite, and Tailwind CSS v3 with the v5 Tactile Editorial visual system (Sunlit Studio light theme and Late-Night Dev Shift dark theme).

## Tech Stack

- **Framework:** Vue 3 (`^3.4.0`, Composition API with `<script setup>`)
- **Build Tool:** Vite (`^5.0.0`) with `@vitejs/plugin-vue`
- **Styling:** Tailwind CSS (`^3.4.1`), PostCSS, Autoprefixer, and CSS custom properties in `src/style.css`
- **Motion & Scroll:** GSAP (`^3.15.0`) and Lenis (`lenis ^1.3.32`)
- **Utilities & Icons:** `@vueuse/core` and `lucide-vue-next`
- **Typography:** `@fontsource-variable/inter`, `@fontsource-variable/jetbrains-mono`, and `@fontsource-variable/fraunces`

## Project Structure

- `src/App.vue`: Root shell managing theme (`auto`, `light`, `dark`), language (`id`, `en`), scroll orchestration, `SpecDrawer`, and `CommandPalette`.
- `src/components/layout/`: `Navbar.vue` and `Footer.vue`.
- `src/components/sections/`: `Hero.vue`, `About.vue`, `Works.vue`, `Skills.vue`, `Experience.vue`, and `Contact.vue`.
- `src/components/ui/`: `CommandPalette.vue`, `ProjectCard.vue`, and `SpecDrawer.vue`.
- `src/components/visuals/`: `ProjectVisual.vue`, `SchematicAuraSqm.vue`, `SchematicCredentialChain.vue`, and `SchematicNeuroSymbolic.vue`.
- `src/composables/`: `useScrollMotion.js` and `useThemeTransition.js`.
- `src/data/`: `careerProfile.js`, `projects.js`, and `locales.js`.
- `scripts/prerender.mjs`: Prerenders the built app into `dist/index.html` during `npm run build`.
- `scripts/sync-github-avatar.mjs`: Syncs the local GitHub avatar asset into `public/avatar-github.jpg` and `public/avatar-meta.json`.

## Local Development

### Prerequisites

- Node.js and npm installed locally.

### Scripts

- `npm install`: Install dependencies.
- `npm run dev`: Start the Vite development server.
- `npm run build`: Compile the production bundle into `dist/`.
- `npm run preview`: Preview the compiled production build locally.
- `npm run validate`: Run the production build check (`npm run build`).
- `npm run avatar:sync`: Update the cached GitHub profile image in `public/`.
