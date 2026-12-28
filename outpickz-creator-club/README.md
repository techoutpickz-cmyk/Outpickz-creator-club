# OUTPICKZ Creator Club – Next.js + CSS

Responsive implementation of the supplied white-and-pink reference. Uses
the Next.js App Router, React JSX, CSS and Lucide icons. Local WebP assets are
cropped from the approved design mockup (not original high-resolution photography).

## Run locally

Use Node 20 or newer.

```sh
npm install
npm run dev
```

Open http://localhost:3000. The existing /creator-club URL renders the same page for compatibility. Both routes share one CreatorClub component.

For a production build, run `npm run build` followed by `npm start`.

## Files
- `app/page.jsx` — homepage.
- `app/creator-club/page.jsx` — compatible alternate route.
- `components/creatorclub/CreatorClub.jsx` — shared navigation, hero, sections, footer and FAQ.
- `components/creatorclub/CreatorClubForm.jsx` and `CreatorClubForm.css` — shared four-step application form and styles.
- `app/globals.css` — all styling, breakpoints and theme variables.
- `app/layout.jsx` — root layout and metadata.
- `public/images/` — image assets extracted from the supplied mockup.

## Integration
1. Replace `public/images/logo.webp` with the official transparent OUTPICKZ
   logo if needed, and swap the crops for original, high-resolution assets when available.
2. Copy `.env.example` to `.env.local`. Set the live store URL and
   social profile URLs. Restart the dev server.
3. Footer paths in `footerGroups` are suggested routes: replace them with the
   exact routes from your existing Outpickz website. Without a store or the
   existing routes, these links will not resolve in this standalone landing page.
4. Apply Now and Join the Creator Club open the existing four-step form, which submits to https://outpickz.com/api/creator-club/apply/. The API must allow the deployment origin (CORS).
5. Social icons are non-interactive until their real URLs are configured.

The layout is an original implementation of the provided design, not a flattened
screenshot. All text, icons, links, sections, and buttons are editable JSX/CSS.

## Scroll animations and favicon
- Creator Club uses the same scroll-reveal keyframes and timing as the Outpickz
  Dropshipping page: 850ms standard reveals, 1100ms image wipes, 140ms card
  staggering (capped at 560ms), and the same cubic-bezier easing.
- The static hero uses staggered 850ms fade-up text (130ms spacing) and a
  1350ms initial image zoom; the hero CTA row fades together at 260ms without translation.
  How It Works uses the Dropshipping card-reveal
  effect, without changing the staircase layout.
- `components/creatorclub/useScrollReveal.js` uses the Web Animations API and
  one IntersectionObserver per page; scroll reveals run once. The mobile
  breakpoint (600px) removes scroll staggering and replaces horizontal
  entrance effects with a vertical rise. Reduced motion and unsupported
  browser APIs leave the content visible. No new package is required.
- Favicons are configured in `app/layout.jsx` via Next.js metadata, and the files
  under `public/assets/img/favicons/` are derived from the supplied logo's brand
  mark. Replace the files in that folder with your official favicon set if needed.

## Full-width hero banner
- The new creator-studio background is a generated WebP asset at `public/images/creator-hero-banner.webp`. Desktop uses a full-bleed photo; mobile stacks live text above a right-aligned image crop. The existing navigation, CTA handlers and entrance animations remain intact.


## Mobile hero and How It Works
- At widths up to 820px, the hero image is clipped to its own frame, uses
  a short opacity-only fade, and has a smaller gap above the image.
- The mobile journey has a distinct 740ms left-to-right reveal, with
  160ms between nearby card starts (delay capped at 480ms).
- Desktop image zoom and desktop journey card animations keep their
  original behavior. Mobile reduced-motion settings still disable reveals.
