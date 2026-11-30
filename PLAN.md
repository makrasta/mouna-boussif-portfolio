# Mouna Boussif Portfolio: Roadmap

The site is built in small phases. Each phase ends with working, reviewed screens before the next one begins.

## Phase 1: Visual identity and homepage foundation (complete)

- Brand palette (ivory, cream, burgundy, deep burgundy, dusty rose, champagne, dark text) as design tokens.
- Typography pairing: Cormorant Garamond for display, Manrope for body.
- Editorial design system: eyebrow labels, section headings, hairline rules, square CTAs, warm shadows.
- Reusable components: `SiteHeader` (with mobile menu), `SiteFooter`, `Section`, `SectionHeading`, `Eyebrow`, and `ScriptCover`.
- Homepage: hero with generated still-life image, scripts library preview with placeholder covers, about and contact placeholders.
- `cdnImage()` helper for Netlify Image CDN URLs.

## Phase 2: Scripts Library (next)

The centrepiece of the site. Each script needs:

1. **Data model.** One script per entry with slug, title, category, description, cover, tags, and body content (narration, dialogue, scene headings, production notes). Decide the storage format first: markdown files with frontmatter (easiest to add by hand) or structured data. Both keep the `ScriptSummary` shape the homepage already uses.
2. **Library page** at `/scripts`. Covers in a responsive grid, search by title and description, and filter by category. Empty and no-results states.
3. **Reading page** at `/scripts/$slug`. A full-page reading experience with its own `head()` metadata, a cover header, and typography for narration, dialogue (speaker labels), scene headings, and production notes. Previous and next navigation.
4. **Related scripts** on each reading page, matched by category and tags.
5. **Cover artwork.** Support optional cover images through the Image CDN, using the typographic cover as the fallback.
6. **Adding a script.** Document the steps in AGENTS.md so new scripts need no new page code.

## Phase 3: About page

- Full About page at `/about` with the biography, approach, and selected background, supplied by Mouna.
- Replace the homepage About placeholder with a short introduction that links to the full page.

## Phase 4: Contact

- Contact section and enquiry form using Netlify Forms, with validation and clear success and error states.
- Contact details supplied by Mouna.

## Phase 5: Polish and launch readiness

- Per-page metadata and social share images.
- Accessibility pass: keyboard navigation, focus order, contrast, reduced motion.
- Performance pass: image sizes, font loading, and Core Web Vitals.
- Final content review and replacement of all placeholder copy.

## Open content questions

- Which script categories should appear in the filters?
- Which contact method should the enquiry form use?
- Should any scripts stay private, or be shown only after an enquiry?
