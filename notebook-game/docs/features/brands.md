# Feature: Brand Replacement Planner (`/brands`)

**Status:** Implemented  
**Date:** 12/20/2026  
**Naming (12/21/2026):** the brand names were cleared against existing trademarks, apps and games. Risky names (Oblivion, Mailo, Sched, Chirp, GhostFace, Grid, Wayfinder, Lumos, Pockit and others) were replaced by generic words, mostly with a dark double meaning (Deadlines, Terminal, Takeout, Search Party), plus the `Legacy` prefix for the tech family (Legacy OS, Legacy Maps, LeMail). Avoid generic words that are famous marks in the same class (Windows, Word, Numbers, Pages, Messenger, Match, Snap). Fictional domains use one TLD per monopoly: `.lgcy`, `.social`, `.mile`, `.estate`, `.leak` (`genericSite.ts`). Internal ids and component/file names (`seek`, `GlideMark`) keep the old names; `brandsData.ts` is the unused original option list.

**Main files:**
- `src/brands/brandsData.ts` (full reference data: 5 monopolies, 28 brands, 3 options each)
- `src/brands/brandsSelection.ts` (final selection)
- `src/brands/languages.ts` (visual language summary of each monopoly)
- `src/brands/palettes.ts` (5-color palette per brand and monopoly, `shade()`, `readable()`)
- `src/brands/wordmarks.ts` (font specs exported in JSON)
- `src/brands/marks/` (registry of the chosen icons, `chosenMarks.ts` adapters, `OblivionPlate.tsx`, `PressTile.tsx`, `MarkLetter.tsx`, the original Estate/Estate Bank marks)
- `src/icons/` (route `/icons`: icon picker, family tiles, new-concept and refined icons)
- `src/brands/logotypes/` (pure typographic transparent logotypes: bespoke components for Estate, Daily Leak, and Last Mile; spec-driven `StyledLogotype.tsx` for Glasshouse and Legacy; `LogotypeView.tsx`, `registry.ts`)
- `src/brands/BrandLogo.tsx` (delegates to `marks/registry.ts`)
- `src/brands/MonopolyLogo.tsx` (delegates to `marks/registry.ts`)
- `src/brands/BrandLockup.tsx` (transparent typographic lockup, delegates to `LogotypeView`)
- `src/brands/BrandsPage.tsx` (page component showing Icon + Logo for every monopoly and brand)
- `src/brands/brands.css` (styles)
- `src/brands/route.ts` (route helper)
- `src/App.tsx` (route wiring)

---

## Objective

Plan and record the replacement of real-world brand names in the game with fictional ones, grouped into 5 monopolies. The page showcases the icon and typographic logo of each monopoly and each brand alongside its 5-color palette and rationale, and exports the selection as JSON.

---

## Monopolies

| Monopoly | Rationale | Brands |
|---|---|---|
| Legacy | Your data outlives you. Probably. | 14 (OS, browser, email, maps, calendar, cloud, search, spreadsheet, calculator, files, notes, terminal, photos) |
| Glasshouse | Everyone can see in. Nobody can see out. | 6 (messaging, photo social, general social, microblog, professional, dating) |
| Last Mile | Delivering while you sleep. Or do not. | 3 (ride-hailing, ride-hailing-alt, food-delivery) |
| Estate | Money in. Money stays in. | 2 (bank, card-network) |
| Daily Leak | Truth is dead. We buried it. | 3 (news-portal, forum, police-report) |

---

## Page behavior

- Route `/brands` renders `BrandsPage`.
- Each monopoly header renders an **Icon** (`MonopolyLogo`) and a **Logo** (`LogotypeView`) side by side, followed by rationale, visual language rule, house font, and 5-swatch house palette.
- Each brand card renders an **Icon** (`BrandLogo`) and a **Logo** (`BrandLockup`) side by side, followed by the real-world analogue, 5 swatches with hex codes, font spec, logo description, and rationale.
- "Copy JSON" and "Show/Hide JSON" expose the full structured dataset.
- Scroll is enabled on mount (overrides global `overflow: hidden`) and restored on unmount.

---

## Visual identity system (v3)

Each monopoly owns a cohesive graphic language built from dedicated SVG icon components (`src/brands/marks/`) and transparent typographic-only logotypes (`src/brands/logotypes/` — no symbol, no colored box).

| Monopoly | Language | Tile / Icon System |
|---|---|---|
| Legacy | Flat OS squircle | Clean white-to-tint squircle (`OblivionPlate`) with multi-tone flat vector mark (no corner notification badge) |
| Glasshouse | Glossy glass disc | High-chroma glass orb with inner rim, top sheen, and optically centered frosted white mark with one bright accent pop |
| Last Mile | Night shift asphalt | Clean dark asphalt slab (no stripes) with heavy headlight-cream / rust emblems |
| Estate | Armored brass & navy | Deep chamfered plate, engraved double rim with corner hardware, layered metallic emblem, classical geometry |
| Daily Leak | Newsprint & press ink | Solid press-ink tile with a folded newsprint corner (`PressTile`), paper-colored emblem, broadsheet masthead type |

### Icons (picked on `/icons`, 12/21/2026)

The 33 brand/monopoly icons plus the 5 system apps were chosen on `/icons` (`src/icons/`): A current, B detailed initial on the family tile, C new concept; the icons kept as A then got a refined version (R). Final set:
- **New concept (`src/icons/alt/`)**: Legacy (hourglass), Legacy Browser (browser window with compass), Legacy Maps (tri-fold map with route), Sheets (sheet with bar chart), Calculator (4 operator keys), Notes (pinned sticky note and pencil), Glasshouse (glass house), Chat, Exposure (aperture iris), Friends (two silhouettes, one fading), Posts (megaphone), Careers (briefcase with falling arrow), Debit (EMV chip with contactless waves), Daily Leak (eye through torn newspaper), and the system apps Phone, Camera, Settings, Email game, Design System (Legacy tile).
- **Initial (option B)**: Headlines, a masthead serif "H" on the Daily Leak press tile.
- **Refined originals (`src/icons/refined/`)**: Legacy OS, Legacy Mobile, LeMail, Deadlines, Legacy Cloud, Search Party, Files, Terminal, Gallery, Singles, Last Mile, Last Ride, Last Cab, Takeout, Estate and Estate Bank (original vault/colonnade plus a polish layer, `PolishFrame`), Forum, Report.
- Wiring: `src/brands/marks/registry.ts` + adapters in `chosenMarks.ts`; family tiles in `src/icons/tiles/FamilyTile.tsx` (Legacy `OblivionPlate`, Glasshouse glass disc, Last Mile asphalt without curb stripe, Estate vault plate, Daily Leak `PressTile` ink square with folded corner).

The legacy primitive-based `src/brands/glyphs.ts` renderer has been removed.

### Transparent logotypes (`src/brands/logotypes/`)

Logos are pure typography on a transparent background (no icon symbol, no colored container box), including dedicated logotypes for all 5 monopolies. `StyledLogotype.tsx` supports varied accent treatments (`none`, `inline-dot`, `cursor`, `solid`, `overline`, `left-bar`, `brackets`, `wave`, `dashed`, `step`, `split`, `dots`, `dot-end`, `double`) so neighboring brands do not repeat the same underline.

### Palettes

Each brand and monopoly has a 5-color ladder in `palettes.ts` (Tint, Light, Core, Deep, Accent), excluding pure black and white. The JSON export includes the palette of each brand and monopoly.
