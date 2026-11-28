# ATELIER LUMEN

ATELIER LUMEN is a responsive café website built with React and Vite. Its visual identity uses a Modern Botanical palette: Warm Cream (`#F5F2E9`), Light Sage (`#DCE3D3`), Dark Olive (`#30372B`), Muted Olive (`#657354`), and Natural Sand (`#B8AA91`). Playfair Display is used for headings and Manrope for body copy and navigation.

## Technology

- React 19 and JavaScript
- Vite 8
- Tailwind CSS v4 through the Vite plugin
- React Router DOM
- GSAP and ScrollTrigger
- Lucide React
- Oxlint

## Routes

- `/` — editorial homepage with coffee, kitchen, café experience, favourites, and visit sections
- `/menu` — searchable and filterable menu with item details and tasting-box actions
- `/about` — brand approach and café storytelling
- `/gallery` — category-filtered photo gallery with a keyboard-operable lightbox
- `/contact` — contact form, visit information, and FAQ

The shared navigation, footer, reservation dialog, tasting-box drawer, and scroll-to-top behavior are in `src/components/`. Route content is in `src/pages/`; menu and gallery entries are in `src/data/`.

## Local development

```sh
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

The reservation, contact, newsletter, and tasting-box checkout interactions are frontend demonstrations only. They do not submit data to a backend or process payments. Confirmed business location, opening hours, staff biographies, and customer testimonials were not provided, so the site does not present invented details for them. Most editorial photography is loaded from Unsplash; the homepage hero image is bundled in `src/assets/`.
