# Feature: Brand Replacement Planner (`/brands`)

**Status:** ✅ Implemented  
**Date:** 12/20/2026  
**Main files:**
- `src/brands/brandsData.ts` (full data: 5 monopolies, 28 brands, 3 options each)
- `src/brands/brandsSelection.ts` (final selection)
- `src/brands/BrandsPage.tsx` (page component)
- `src/brands/brands.css` (styles)
- `src/brands/route.ts` (route helper)
- `src/App.tsx` (route wiring)

---

## Objective

Plan and record the replacement of real-world brand names in the game with fictional ones, grouped into 5 monopolies. The page lists the monopolies and their brands, offers 3 fictional identity variations per brand (name, logo, typography, color, rationale), and exports the selection as JSON.

---

## Monopolies

| Monopoly | Rationale | Brands |
|---|---|---|
| Oblivion | Your data outlives you. Probably. | 14 (OS, browser, email, maps, calendar, cloud, search, spreadsheet, calculator, files, notes, terminal, photos) |
| Glasshouse | Everyone can see in. Nobody can see out. | 6 (messaging, photo social, general social, microblog, professional, dating) |
| Graveyard Shift | Delivering while you sleep. Or do not. | 3 (ride-hailing, ride-hailing-alt, food-delivery) |
| Iron Vault | Money in. Money stays in. | 2 (bank, card-network) |
| Daily Leak | Truth is dead. We buried it. | 3 (news-portal, forum, police-report) |

The first monopoly (tech) holds the operating systems (computer and mobile) plus generic programs.

---

## Page behavior

- Route `/brands` renders `BrandsPage`.
- First version: radios to pick one monopoly name and one variation per brand, with a live JSON preview and "Copy JSON" button.
- Cleaned version (current): shows only the final selection in 5 columns (one per monopoly). Radios removed. "Copy JSON" still available, plus a toggle to show/hide the JSON.
- Scroll enabled on the page (overrides the global `overflow: hidden` in `base.css` on mount, restored on unmount).

---

## Final selection

Stored in `src/brands/brandsSelection.ts`. Monopoly names: Oblivion, Glasshouse, Graveyard Shift, Iron Vault, Daily Leak. Brand variations chosen per the exported JSON.

---

## Notes

- `brandsData.ts` is kept as the full reference (all options). The cleaned page reads from `brandsSelection.ts`.
- No commit of build artifacts' logic changes beyond the normal build output.
