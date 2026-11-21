# NouNAZ Group of Companies — Premium Website

## Pages (each its own URL with unique SEO title/description)
1. Home `/` — cinematic hero ("Every Journey. Thoughtfully Arranged."), INDIA · UAE · BAHRAIN tag, quick inquiry panel, six service blocks, about teaser, destinations preview, closing CTA ("A car. A transfer. A holiday. A complete travel plan.")
2. About `/about` — "More Than Getting You There." story, values; no invented dates, stats or awards
3. Car Rentals `/car-rentals` — vehicle categories with imagery + "Request Availability", rental options, request form
4. Tours & Packages `/tours` — inquiry-based, customizable package themes
5. Travel Services `/travel-services` — flights, stays, ground transport, tour planning, visa/insurance assistance, coordination, with third-party disclaimer
6. Destinations `/destinations` — India, UAE, Bahrain, International; editorial cards (name, photo, description, duration, attractions, activities, inquiry CTA)
7. Contact `/contact` — full inquiry form, India / UAE / Bahrain contact blocks (left as "to be added" until real details are provided; no map until addresses exist)
8. Privacy `/privacy` and Terms `/terms` — short placeholder pages so footer links work

Shared: sticky header with mobile menu, sophisticated footer, subtle floating WhatsApp button.

## Inquiry flow
- All forms validate input, then open WhatsApp with a neatly formatted message of the details entered.
- WhatsApp number, emails, phones, addresses and social links live in one settings file.
- If no WhatsApp number is set, forms show a polite success message asking users to call/email instead — no fake number.
- No fake bookings or confirmations.

## Design
- Logo taken from the uploaded PDF (converted to image), used in header and footer.
- Palette: deep plum from the logo, ivory, soft beige, charcoal; restrained gold-ish accent.
- Type: Cormorant Garamond (serif headlines) + Manrope (body).
- Large photography (generated, realistic), editorial layouts, sharp corners, subtle fade-in animations.

## Technical details
- TanStack Start file routes; shared Header/Footer in `__root.tsx`.
- `src/config/site.ts` for contact/WhatsApp/social; `src/data/destinations.ts` and `services.ts` as editable lists.
- `buildWhatsAppMessage()` helper with a small unit test; zod validation via react-hook-form.
- JSON-LD TravelAgency schema on home; per-route head() with og tags.
- Frontend only for now; structured to add backend (CRM, bookings, admin) later.
