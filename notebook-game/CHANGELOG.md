# Changelog — Discovery Chain

## [12/21/2026] - Feature: Filer Sort Game (Drag and Drop) + Remove Broken Mini-Games

### Implemented
- **Filer sort game** (`src/brands/sites/apps/filer/FilerGame.tsx`, `filerGameData.ts`): procedural mini-game with Filer skin, separate from the Filer app. Each round draws 3 folder themes and 9 loose files (3 per folder) from a seeded generator (`mulberry32`) across 9 disjoint themes (Photos/Documents/Music/Videos/Sheets/Archives/Code/Books/Design); drag a file onto the right folder (or click file then folder). Wrong drop counts a mistake and leaves the file loose; all 9 filed shows the result and "New files".
- **Game entry point**: "Game" button added to the Filer card in `/brands` (`BrandsPage.tsx`); `startInGame` wired through `BrandSiteModal` → `WebAppView` → `FilerApp`.
- **Removed broken games**: removed Grid "Spot the error" (`GridSpotGame.tsx`, button/branch in `GridApp.tsx`) and Banco "Sort the statement" (state/logic/section in `BancoHome.tsx`), plus orphan `.bs-spot-row*`/`.bs-bank-sort*` CSS.

---

## [12/21/2026] - Feature: Brand Apps Polish Round (Photos, Logins, Work Games, Seek Deep Links)

### Implemented
- **Photos everywhere + natural heights**: shared `AccountAvatar` (Chatto, Chirp, Worknet, MonopolyAppNav, Plaza, Beacon authors, Banco holder, Mailo senders) replaces initials/text; landscape photos in brand apps render at natural 16:9 height (Picta, Matcha, rides, DeadFood, LastPic, GhostFace cover, Skybox/Filer previews, mobile photo tiles now 16:9) instead of fixed-height cover crops — small list thumbs and square avatars still crop
- **Remembered logins**: `MonopolyLogin` opens with the account email pre-filled (player name slugged onto the monopoly domain via `rememberedAccountEmail` in `shared/account.ts`) and focus on the password; `MailoLogin`/`WayfinderLogin` are now thin wrappers around it
- **Work games**: email game redesigned in both `brands/.../mailGameData.ts` and `os/data/mailGame.ts` — 8 decision scenarios (spam, suspicious link, angry client…) with the trivially right reply, no datum-swapping; new **Spot the error** wrong-total game in Grid (`GridSpotGame.tsx`, from the sheet header) and **Sort the statement** categorization game in Banco
- **Seek**: index completed to all 28 brands; typing shows an autocomplete dropdown (apps, Beacon news, Plaza topics), Enter opens a plain Google-like results list with no categories, and clicking lands straight in the app — news/forum results open the exact article/topic via a `postRequest` deep link (`BrandSiteModal` → `WebAppView` → `BeaconApp`/`PlazaApp` initial ids)
- **Daily Leak**: Beacon gets article photos, list thumbs and author avatars; Plaza gets author avatars, OP badges, reply votes, a New topic composer and the player's name on guest replies; Reporta detail gets a place photo and reporter avatar, and its form is now the game's **ELECTRONIC POLICE REPORT** — every line a 100% autocomplete datalist field (Reporter, Subject, CASE SUMMARY, Reasons, Responsible, Date, Place, Method, Accomplice, False clue, Current location, Decisive proof) with the line count following the difficulty ladder (2/5/9/14 blanks, seeded from the story difficulty in-game, chips override in preview)
- **Iron Vault**: Banco statement gains account filter tabs (All/Checking/Savings), grouping by day, per-channel icons and the holder avatar; Swipex card uses the real 1.586:1 credit-card ratio
- **Graveyard Shift**: FinalFare rebuilt around an upfront-fare simulator (traffic, luggage, tip), choosable driver offers, cancel/complete/rate and a LastRide meter comparison; both ride apps share `RidePrefs` (pickup incl. custom address, payment method, custom destination) replacing the fixed “Current location / Swipex •••• 4821” text; DeadFood orders track automatically with a courier card + route map, the cart survives leaving a menu, and switching restaurants with items asks first
- **Files & media**: Skybox and Filer previews open in a modal (transparent-black backdrop) with real procedural images; Wayfinder places get thumbs and a selected-place photo; Picta gets a 9:16 full-cover story viewer (progress bars, 5 s timer, tap zones, no arrows, no scroll jump), a post-photo composer and avatar comments with spacing; Worknet gets monopoly-logo company tiles, a full-bleed profile cover and explicit Connect/Pending/Withdraw/Connected/Message states; Mailo gets sender avatars, attachment previews with download, reply (to Sent), archive, mark-unread and report-spam; GhostFace profile name sits below the banner
- Registered `AccountAvatar`/`RidePrefs` in `apps/shared/`, `entryForApp` in `monopolyApps.ts`; documented in `docs/ARCHITECTURE.md` (brand apps, work games, procedural images bullets); rebuilt `dist/`

---

## [12/20/2026] - Feature: Iron Vault and Daily Leak Web Apps

### Implemented
- **Iron Vault web apps** (`src/brands/sites/apps/banco/`, `swipex/`) behind one shared login (finance SSO session in `BrandSiteModal`; signing in to either opens both and the shared `MonopolyAppNav` drawer switches between them)
  - **Banco** — checking and savings balances, savings deposit/withdraw form with live balance and statement entries, and a searchable statement that shows the author of every movement
  - **Swipex** — credit card visual (holder from the signed-in account, ending 4821), current invoice with due date and limit bar, Pay invoice action, searchable purchases and previous invoices
- **Daily Leak web apps** (`src/brands/sites/apps/beacon/`, `plaza/`, `reporta/`), public (no login gate)
  - **Beacon** — news portal with today's edition (03/14), front page lead story, sections (City, Crime, Obituaries, Business), search and article reader with byline, drop cap and correction note
  - **Plaza** — forum with category chips and search, topics and replies, reply composer as guest, and locked posts that open with the monthly press code (`0314`, printed in the pinned notice and tied to the 03/14 Beacon front page date)
  - **Reporta** — public police occurrence records (searchable list, record detail with status, precinct, location and narrative) and a File a report form that assigns the next `BO-2026-NNNN` number
- Registered in `webApps.ts` (`Open Banco`, `Open Swipex`, `Read Beacon`, `Open Plaza`, `Open Reporta`), `monopolyApps.ts` (`finance` and `media` entries — media: Beacon, Plaza, Reporta), `WebAppView.tsx` and `brandKind.ts` (Swipex now `Web app`); shared `accountDisplayName` helper in `apps/shared/account.ts`
- Documented in `docs/ARCHITECTURE.md` (brand sites & web apps bullet); rebuilt `dist/`.

---

## [12/20/2026] - Feature: Procedural Photos in Apps, Photos Grid, GitHub Pages Routes

### Implemented
- **Photos grid (`/photos`)**: one responsive 16:9 grid for every landscape kind (`minmax(200px, 1fr)`), avatars in their own `minmax(92px, 1fr)` grid capped at 128 px, framed cards with hover, and section count in the heading
- **Procedural images in `/brands` apps**: `src/photos/ProcImage.tsx` renders `kind` + `seed` with the cached generator; LastPic uses photos and places (thumb + viewer), Picta uses photos and avatars, GhostFace uses a place cover and avatars, Matcha uses a profile photo and avatars, the mobile LastPic uses photos
- **Graveyard Shift apps**: LastRide gets driver avatar and car photo, place thumbs per destination, car thumbs in history, trip saved to history with rating on end plus "Book another ride"; FinalFare gets driver avatar, car photo and place thumbs; DeadFood gets place covers/menu hero, food photos per dish and order status buttons (Preparing → On the way → Delivered)
- **GitHub Pages deep links**: root `404.html` redirects `/notebook-game/dist/<route>` to `/notebook-game/dist/#<route>` and `src/routePath.ts` lets every route matcher read the hash route, so `/photos`, `/brands`, `/os`, `/mobile`, `/3d`, `/notes` open directly from the Pages build

---

## [12/20/2026] - Feature: Graveyard Shift Web Apps

### Implemented
- **Three Graveyard Shift web apps** (`src/brands/sites/apps/lastride/`, `finalfare/`, `deadfood/`), built like the others: institutional hero button and **Open App** card button open the app in the modal; they are public (no login gate — the Graveyard Shift monopoly has no SSO demo)
  - **LastRide** — ride-hailing flow with a stylized route map, destination picker, ride options (car type/ETA/price), driver assignment with rating, and trip history with star ratings
  - **FinalFare** — upfront-fare flow with route map, locked fare breakdown (trip + service fee), driver match/confirm, and fare history with status
  - **DeadFood** — food delivery flow with restaurant cards (cover photo, rating, delivery time/fee), per-restaurant menu with dish photos/prices/add-to-cart, cart + place order, and order tracking
  - Shared stylized `RouteMap` SVG (`apps/shared/RouteMap.tsx`) for the two ride apps; all three adapt to desktop and the mobile frame (360 × 640)
- Registered in `src/brands/sites/apps/webApps.ts` (brand sites' hero/nav button becomes "Open LastRide" / "Open FinalFare" / "Open DeadFood") and in `monopolyApps.ts` (`transport` web entries under the shared `MonopolyAppNav` drawer); the three brands are now classified `Web app` in `brandKind.ts`
- Documented in `docs/ARCHITECTURE.md` (brand sites & web apps bullet); rebuilt dist/.

---

## [12/20/2026] - Fix: LastPic Photo Overlay Stays Inside the Modal

### Fixed
- **LastPic photo modal backdrop** (`generic-site.css`, `apps/lastpic/LastPicApp.tsx`)
  - Was `position: fixed`, covering the whole viewport and escaping the `/brands` modal
  - Now absolute inside `.bs-app` (`position: relative`, `min-height: 100%` fills the modal body), so the backdrop covers the modal edge to edge even when the app content is shorter than the viewport; the panel scrolls into the center when a photo opens

---

## [12/20/2026] - Feature: Glasshouse Web Apps

### Implemented
- **Six Glasshouse web apps** (`src/brands/sites/apps/chatto/`, `picta/`, `ghostface/`, `chirp/`, `worknet/`, `matcha/`), built like Oblivion's: institutional hero button and **Open App** card button open the app in the modal, behind the one-login-per-monopoly Glasshouse SSO (`social` session) with the shared `MonopolyAppNav` drawer transit
  - **Chatto** — conversation list/search + chat pane with send; **Picta** — stories + photo feed with like/save; **GhostFace** — profile pages (own and friends'), post composer limited to one public post per day, which draws strange corridor comments when the disappeared poster resurfaces; **Chirp** — public timeline + 280-char composer; **Worknet** — profile, jobs (Apply) and people (Connect); **Matcha** — discover deck (like/pass, mutual likes become matches)
  - Posting identity comes from the signed-in account (display name/handle), never a generic "You"
- **Search headers standardized**: in every app with search on the logo line (Oblivion and Glasshouse), the logo box takes the search field's height with the wordmark set at a common size and natural width; the search field flexes into the remaining space
- **Documentation**
  - Built list, SSO coverage and the header standard registered in `docs/ARCHITECTURE.md` (brand sites & web apps bullet)

---

## [12/20/2026] - Feature: One Login Per Monopoly (SSO) + Skybox Web App

### Implemented
- **Monopoly session mechanic** (`src/brands/sites/BrandSiteModal.tsx`, `apps/MonopolyLogin.tsx`)
  - One sign-in per monopoly: logging in to any of its web apps unlocks the others (SSO demo state in the modal, keyed by monopoly)
  - Mailo inbox, Wayfinder history, Sched calendar and Skybox files now skip their login gate when the Oblivion session exists
  - Public by design: Seek search and the Wayfinder map itself (history stays gated)
- **Skybox web app** (`src/brands/sites/apps/skybox/`)
  - Login gate, folder browsing with breadcrumbs, file preview, shared backup, and password-locked Restricted files
- **Shared monopoly nav + native app previews**
  - Web apps of a monopoly share a nav strip (`MonopolyAppNav`, icon-only house mark, apps drawer, account dropdown with sign-out) to transit between them; native apps stay out of it
  - Oblivion native apps (Grid, Num, Filer, Scribble, Console, LastPic) now render inside the `/brands` modal for testing outside the OS
  - App headers standardized (logotype only, search on the logo line); Grid/Mailo gained in-modal work games (Game button on the `/brands` card); calculator is full-width on desktop; Filer gained system chrome (nav bar, breadcrumbs, subfolders, sort, grid/list); Scribble notes are renamable; LastPic gained folders and a photo modal
- **Documentation**
  - Mechanic registered in `docs/ARCHITECTURE.md` (brand sites & web apps bullet)

---

## [12/19/2026] - Feature: Connections Between Discoveries and Tabbed Map

### Implemented
- **Keys linking one discovery to another** (`linkNodes` and `linkMasterLocks` in `src/game/discovery.ts`)
  - Letter → notebook password unlocks the "Unlocked" nodes
  - Email/message → hidden password unlocks the hidden file
  - Note/file → hidden password unlocks a locked app (Instagram, Facebook or dating site)
  - Photo → photo date unlocks the Maps search, which reveals the place
  - Master → more passwords (calendar, terminal, bank, archived messages, backup, Drive) and the event date unlocks the trip history
  - B.O. depends on all discoveries
- **Connection map** (`src/game/connections.ts` + `src/ui/menu/DiscoveryGraph.tsx`)
  - Column layout, colored arrows by key type (password, date, B.O.)
  - Clicking a node shows what unlocks it, what it unlocks and the revealed information
- **Tabs in the Discovery Chain:** Connections (map) and Details (accordions)
- **Source icons** switched from emoji to `lucide-react` (`discoveryIcons.ts`)

### Created Files
- `src/game/connections.ts`
- `src/ui/menu/DiscoveryGraph.tsx`
- `src/ui/menu/DiscoveryDetails.tsx`
- `src/ui/menu/discoveryIcons.ts`

### Modified Files
- `src/game/discovery.ts` — connection fields and key linking
- `src/ui/menu/StoryPreview.tsx` — Connections and Details tabs
- `src/styles/menu.css` — tab, graph and detail panel styles
- `docs/ARCHITECTURE.md` — discovery chain and connection map

---

## [12/19/2024] - Feature: Player Name Personalization + `noroutine` Command

### Implemented
- **Player name capture with persistence**
  - Initial screen asks for the name before the main menu
  - Name saved in `localStorage` (key: `notebook-game-player-name`)
  - Personalized note: "{Name},\nIf this box reached you..."
  - Personalized work emails: "Good morning, {Name}."
  - "Clear data" button in the menu (bottom right) removes the name and reloads

- **`noroutine` command for free notebook use**
  - Type `'` to open the console, then `noroutine` to activate
  - Allows using notebooks outside the routine (eases testing and exploration)
  - Notebooks always available when activated

### Created Files
- `src/ui/menu/NameEntry.tsx` — Name entry screen

### Modified Files
- `src/game/slices/menu.ts` — `playerName` state, persistence in `localStorage`, `clearGameData()` function
- `src/game/slices/console.ts` — `noroutine` command and `noroutine` flag
- `src/ui/menu/MainMenu.tsx` — "Clear data" button
- `src/ui/menu/Menu.tsx` — Shows `NameEntry` when the name is not saved
- `src/os/data/mail.ts` — `getMailbox(profile, playerName)` function that replaces `{name}` in emails
- `src/os/apps/MailApp.tsx` — Uses `getMailbox` for personalized emails
- `src/world/routine/labels.ts` — Notebooks check `noroutine` before the phase
- `src/styles/menu.css` — `.name-entry`, `.name-entry-form`, `.name-entry-input`, `.menu-btn-clear` styles
- `docs/ARCHITECTURE.md` — Documented name capture flow and `noroutine` command
- `docs/CONTROLS.md` — Documented `noroutine` command
- `AGENTS.md` — Updated menu description

---

## [12/19/2024] - Fix: Gender Agreement in Relationships

### Fixed
- **Relationships now respect the sender's gender:**
  - Male senders receive: brother, cousin, best friend, ex-boyfriend, neighbor
  - Female senders receive: sister, cousin, best friend, ex-girlfriend, neighbor
  - Eliminates errors like "Ana (ex-boyfriend)" or "Lucas (best friend)"

### Modified Files
- `src/game/story.ts` — `RELATIONSHIPS` array split by gender (male/female)

---

## [12/19/2026] - Feature: Discovery Chain System

### Implemented
- **Complete discovery system organized in expandable accordions**
  - 17 source types (letter, email, Maps, Uber, bank, calendar, photo, terminal, etc.)
  - Visualization with icons, access badges and full content
  - First discovery (letter) and last one (B.O.) open by default

### Procedural Variations
- **Easy mode:** 2 variations (email OR note)
- **Normal mode:** 2 variations (email+notes OR message+file)
- **Hard mode:** 3 complete variations of apps/sites
- **Master mode:** 2 complete variations with 5+ different sources
- 4 text variations for the letter
- 2-3 variations for each email/message type

### Portuguese Fixes
- ✅ Verb agreement fixed ("I will left" → "I will do whatever it takes")
- ✅ Gender system (correct my): "Henrique Salles, **my** psychologist"
- ✅ Professions with gender: accountant/accountant, lawyer/lawyer, etc.

### Improvements
- **Photos with GPS coordinates:** Metadata shows coordinates (-23.5505, -46.6333) instead of the readable place
  - Player must use Maps to discover the real place
- **Kinship discovery:** 3 variations (printed photo, note or WhatsApp contact)
  - Reveals relation: brother, cousin, neighbor, ex-girlfriend, etc.
- **Yellow underlines:** Important information highlighted (`__text__`)
- **Report with highlights:** All answers underlined in the final B.O.
- **Motives in organic text:** "money, blackmail and jealousy" (no longer a numbered list)

### Created Files
- `src/game/discovery.ts` — Complete discovery system
- `docs/APPS_SITES.md` — Mapping real apps → fictional (future)
- `docs/features/cadeia-descobertas.md` — Initial documentation
- `docs/features/cadeia-descobertas-v2.md` — Implemented variations
- `docs/features/cadeia-descobertas-v3.md` — Final fixes

### Modified Files
- `src/game/story.ts` — Genders, professions, coordinates
- `src/ui/menu/StoryPreview.tsx` — Accordions and underlines
- `src/styles/menu.css` — Accordion styles

### Total Discoveries by Difficulty
- **Easy:** 3 discoveries (letter + kinship + culprit)
- **Normal:** 5 discoveries (+ motives)
- **Hard:** 9 discoveries (+ date, coordinates, method, accomplice)
- **Master:** 14 discoveries (+ false clue, current location, decisive proof, extras)

### Next Steps
- [ ] Implement functional apps in the OS (Maps with coordinates, Uber, bank, etc.)
- [ ] Clue collection system during gameplay
- [ ] B.O. App filling interface
- [ ] Replace real names with fictional ones from the game universe