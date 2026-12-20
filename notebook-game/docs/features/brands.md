# Feature: Brand Replacement Planner (`/brands`)

**Status:** Implemented  
**Date:** 12/20/2026  
**Main files:**
- `src/brands/brandsData.ts` (full reference data: 5 monopolies, 28 brands, 3 options each)
- `src/brands/brandsSelection.ts` (final selection)
- `src/brands/languages.ts` (visual language summary of each monopoly)
- `src/brands/palettes.ts` (5-color palette per brand and monopoly, `shade()`, `readable()`)
- `src/brands/wordmarks.ts` (font specs exported in JSON)
- `src/brands/marks/` (33 bespoke 64x64 SVG icon mark components + `OblivionPlate.tsx`, `types.ts`, `registry.ts`)
- `src/brands/logotypes/` (pure typographic transparent logotypes: bespoke components for Iron Vault, Daily Leak, and Graveyard Shift; spec-driven `StyledLogotype.tsx` for Glasshouse and Oblivion; `LogotypeView.tsx`, `registry.ts`)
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
| Oblivion | Your data outlives you. Probably. | 14 (OS, browser, email, maps, calendar, cloud, search, spreadsheet, calculator, files, notes, terminal, photos) |
| Glasshouse | Everyone can see in. Nobody can see out. | 6 (messaging, photo social, general social, microblog, professional, dating) |
| Graveyard Shift | Delivering while you sleep. Or do not. | 3 (ride-hailing, ride-hailing-alt, food-delivery) |
| Iron Vault | Money in. Money stays in. | 2 (bank, card-network) |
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
| Oblivion | Flat OS squircle | Clean white-to-tint squircle (`OblivionPlate`) with multi-tone flat vector mark (no corner notification badge) |
| Glasshouse | Glossy glass disc | High-chroma glass orb with inner rim, top sheen, and optically centered frosted white mark with one bright accent pop |
| Graveyard Shift | Night shift asphalt | Clean dark asphalt slab (no diagonal stripes) with solid curb stripe and heavy headlight-cream / rust emblems |
| Iron Vault | Armored brass & navy | Deep chamfered plate, engraved double rim with corner hardware, layered metallic emblem, classical geometry |
| Daily Leak | Newsprint & press ink | Aged paper plate, dashed registration frame and crop marks, layered ink emblem, broadsheet masthead type |

### Bespoke SVG marks (`src/brands/marks/`)

All 33 marks (5 monopolies + 28 brands) are hand-crafted 64x64 SVG components using multi-stop gradients, `evenodd` cutouts, and transparent `<mask>` apertures so icons scale crisply at any size. Highlights from the final polish pass:
- **Iron Vault**: armored vault door with 3-spoke wheel and ledger-green status jewel; **Banco** neoclassical colonnade; **Swipex** stacked cards sliced by a masked swipe arrow.
- **Daily Leak**: crimson ink leak with carved redacted print lines; **Beacon** broadcast tower crowned with a 2-color watching eye; **Plaza** courtyard dots; **Reporta** dossier clipboard with masked case-closed seal.
- **Graveyard Shift**: crescent moon with speed trails; **LastRide** hearse silhouette with roof cross; **FinalFare** ride-hailing destination map pin with slashed zero; **DeadFood** burger with skull carved in the patty.
- **Glasshouse**: standalone centered glassy eye; **Chatto**, **Picta** (camera with gradient lens ring), **GhostFace**, **Chirp** (original chirping bird head profile with open orange beak and soundwaves), **Worknet**, **Matcha**.
- **Oblivion**: centered eclipse sphere with dashed orbit and warm amber leak spark; **Lumos**, **Pockit**, **Glide** (layered curved horizontal wing), **Mailo**, **Wayfinder**, **Sched**, **Skybox** (centered symmetric cloud and cube), **Seek** (magnifying glass with red X), **Grid**, **Num**, **Filer**, **Scribble**, **Console**, **LastPic**.

The legacy primitive-based `src/brands/glyphs.ts` renderer has been removed.

### Transparent logotypes (`src/brands/logotypes/`)

Logos are pure typography on a transparent background (no icon symbol, no colored container box), including dedicated logotypes for all 5 monopolies. `StyledLogotype.tsx` supports varied accent treatments (`none`, `inline-dot`, `cursor`, `solid`, `overline`, `left-bar`, `brackets`, `wave`, `dashed`, `step`, `split`, `dots`, `dot-end`, `double`) so neighboring brands do not repeat the same underline.

### Palettes

Each brand and monopoly has a 5-color ladder in `palettes.ts` (Tint, Light, Core, Deep, Accent), excluding pure black and white. The JSON export includes the palette of each brand and monopoly.
