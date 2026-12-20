# Feature: Discovery Chain

**Status:** ✅ Implemented  
**Date:** 12/19/2026  
**Main files:**
- `src/game/discovery.ts` (types and generation)
- `src/game/story.ts` (integration)
- `src/ui/menu/StoryPreview.tsx` (visualization)
- `src/styles/menu.css` (accordion styles)

---

## Objective

Turn the generated story (previously a single text block) into a **structured chain of discoveries**, where each piece of information has:
- **Clear origin:** where it is found (app, site, file)
- **Access level:** whether it is public, needs unlocking, investigating or is hidden
- **Full content:** what the player will see when finding that clue

---

## Structure

Each discovery (`DiscoveryNode`) has:

```typescript
{
  id: string;              // Unique identifier
  title: string;           // Short title (e.g.: "Box letter")
  source: SourceType;      // Type (email, maps, uber, bank, etc.)
  access: AccessLevel;     // Access level (public, unlocked, search, hidden, final)
  location: string;        // Where it is found (e.g.: "Gmail", "Google Maps")
  reveals: string[];       // List of revealed information
  content: string;         // Full content (formatted text)
  unlocks?: string[];      // IDs of discoveries this unlocks (future)
}
```

---

## Source Types

17 different source types (defined in `SourceType`):

| Type | Icon | Example | Use |
|------|------|---------|-----|
| `letter` | ✉ | Box letter | Always public, first clue |
| `email` | 📧 | Gmail | Sender's emails |
| `message` | 💬 | WhatsApp | Text messages |
| `maps` | 🗺 | Google Maps | Location history |
| `calendar` | 📅 | Google Calendar | Events and meetings |
| `browser` | 🔍 | Chrome | Browsing history |
| `social` | 📱 | Twitter/X | Posts and rumors |
| `bank` | 💳 | Bank | Statement and transfers |
| `uber` | 🚗 | Uber/99 | Ride history |
| `file` | 📄 | Files | Local documents |
| `note` | 📝 | Notepad | Personal notes |
| `terminal` | ⌨ | Terminal | Command history |
| `photo` | 📷 | Gallery | Photos (defined, not used yet) |
| `cloud` | ☁ | Drive/Dropbox | Cloud files (defined, not used yet) |
| `forum` | 🌐 | ForumBR | Online discussions (defined, not used yet) |
| `site` | 🔗 | Generic sites | News and pages (defined, not used yet) |
| `boApp` | 🚔 | B.O. App | Final resolution |

---

## Access Levels

| Level | Badge | Description |
|-------|-------|-------------|
| `public` | Public | Visible immediately (letter) |
| `unlocked` | Unlocked | Requires notebook password |
| `search` | Investigate | Requires active search in the system |
| `hidden` | Hidden | Requires discovering password/hidden file |
| `final` | Resolution | B.O. App (final filling) |

---

## By Difficulty

### Easy (2 discoveries)
1. **Box letter** (public) → Notebook password
2. **Initial email** (unlocked) → Culprit + What happened

### Normal (4 discoveries)
1. **Box letter** (public) → Notebook password
2. **Initial email** (unlocked) → Suspect + Profession + What happened
3. **Personal notes** (search) → Motives (2-3)
4. **B.O. App** (final) → Full resolution

### Hard (7 discoveries)
1. **Box letter** (public) → Password
2. **Initial email** (unlocked) → Suspect + Profession + What happened
3. **Personal notes** (search) → Motives
4. **Google Maps** (search) → Date + Place (Timeline with location history)
5. **Hidden spreadsheet** (hidden) → Method (suspicious transfers)
6. **Browser history** (search) → Accomplice + Profession (LinkedIn)
7. **B.O. App** (final) → Full resolution

### Master (12 discoveries)
1. **Box letter** (public) → Password
2. **Initial email** (unlocked) → Suspect + Profession + What happened
3. **Personal notes** (search) → Motives
4. **Google Maps** (search) → Date + Place
5. **Hidden spreadsheet** (hidden) → Method
6. **Browser history** (search) → Accomplice
7. **Twitter/X** (search) → False clue + Truth
8. **Uber** (search) → Current location (last trip to the airport)
9. **Google Calendar** (search) → Suspicious meeting (confirms accomplice)
10. **Bank statement** (hidden) → Transfers to the villain (amounts and dates)
11. **Terminal** (hidden) → Decisive proof (command history)
12. **B.O. App** (final) → Full resolution

---

## Visualization (UI)

`StoryPreview` now shows **expandable accordions**:

```
┌─────────────────────────────────────────────────┐
│  Discovery Chain                                │
│  Difficulty: Master · 12 discoveries            │
├─────────────────────────────────────────────────┤
│  ▼ ✉  Box letter               [Public]        │ <- Always open
│     Location: Physical box                       │
│     Information: Password, sender...             │
│     Content: [full text]                        │
├─────────────────────────────────────────────────┤
│  ▶ 📧 Initial email            [Unlocked]       │
├─────────────────────────────────────────────────┤
│  ▶ 🗺  Location history        [Investigate]    │
├─────────────────────────────────────────────────┤
│  ...                                            │
├─────────────────────────────────────────────────┤
│  ▼ 🚔 Police report            [Resolution]     │ <- Always open
│     Location: B.O. App                           │
│     Information: Full resolution                 │
│     Content: [case summary]                     │
└─────────────────────────────────────────────────┘
```

**Visual highlight:**
- First discovery (letter): yellow border
- Last discovery (B.O.): blue border
- Accordions open/close with smooth animation
- Colored badges by access level

---

## Real Example (Master)

```typescript
{
  id: 'maps-when-where',
  title: 'Location history',
  source: 'maps',
  access: 'search',
  location: 'Google Maps (Timeline)',
  reveals: [
    'Date: March 14',
    'Place: in the building parking lot'
  ],
  content: `
Google Maps — Your Timeline

March 14
23:14 — 23:47

in the building parking lot
Stayed 33 minutes

[Last location recorded on this device]
  `
}
```

---

## Future

### Next steps:
1. **Implement apps in the OS:** create functional interfaces (Maps with timeline, Uber with history, etc.)
2. **Collection system:** player marks discoveries as found
3. **Filling the B.O.:** interface to fill the report with collected information
4. **Procedural variation:** draw different apps for the same information (e.g.: Uber OR flight confirmation email)
5. **Fictional universe:** replace real names with fictional ones (see `docs/APPS_SITES.md`)

### Additional ideas:
- **Photo gallery:** photo with metadata (location, date) revealing clues
- **Drive/Dropbox:** synced file the person forgot to delete
- **Forum:** parallel investigation thread with theories
- **News site:** report about a related case
- **Dependencies between discoveries:** one clue reveals another's password (field `unlocks`)

---

## Created/Modified Files

### Created:
- ✅ `src/game/discovery.ts` — Types and generation function
- ✅ `docs/APPS_SITES.md` — Mapping real apps → fictional
- ✅ `docs/features/cadeia-descobertas.md` — This documentation

### Modified:
- ✅ `src/game/story.ts` — Discovery chain integration in generation
- ✅ `src/ui/menu/StoryPreview.tsx` — Accordions instead of single text
- ✅ `src/styles/menu.css` — Accordion styles

---

## Screenshots

_(Waiting for user's visual test)_