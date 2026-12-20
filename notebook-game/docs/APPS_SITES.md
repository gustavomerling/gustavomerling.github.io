# Apps and Sites of the Game Universe

This document maps the real apps and sites used in the code and their future fictional versions in the game universe.

## Current Status
We currently use real names (Gmail, WhatsApp, Uber, etc.) as placeholders. In the future, we will replace them with fictional versions with their own identity in the universe.

---

## App/Site Mapping

### E-mail
- **Real:** Gmail
- **Fictional:** _(to define)_
- **Use:** Sender's emails, old messages, clues
- **Files:** `src/game/discovery.ts`, `src/os/apps/MailApp.tsx`

### Messages
- **Real:** WhatsApp
- **Fictional:** _(to define)_
- **Use:** Text messages, conversations, last contacts
- **Files:** `src/game/discovery.ts`

### Maps and Location
- **Real:** Google Maps (Timeline)
- **Fictional:** _(to define)_
- **Use:** Location history, last known position, routes
- **Files:** `src/game/discovery.ts`

### Calendar
- **Real:** Google Calendar
- **Fictional:** _(to define)_
- **Use:** Events, suspicious meetings, appointments
- **Files:** `src/game/discovery.ts`

### Browser
- **Real:** Chrome
- **Fictional:** _(to define)_
- **Use:** Browsing history, searches, visited sites
- **Files:** `src/game/discovery.ts`

### Social Network
- **Real:** Twitter / X
- **Fictional:** _(to define)_
- **Use:** Suspicious posts, rumors, false clues
- **Files:** `src/game/discovery.ts`

### Transport
- **Real:** Uber / 99
- **Fictional:** _(to define)_
- **Use:** Trip history, last ride, routes
- **Files:** `src/game/discovery.ts`

### Bank
- **Real:** Bank of Brazil
- **Fictional:** _(to define)_
- **Use:** Bank statement, suspicious transfers, PIX
- **Files:** `src/game/discovery.ts`

### Cloud Storage
- **Real:** Google Drive / Dropbox
- **Fictional:** _(to define)_
- **Use:** Synced files, backups, hidden documents
- **Files:** `src/game/discovery.ts` (type defined, not yet used)

### Forum/Community
- **Real:** ForumBR (generic)
- **Fictional:** _(to define)_
- **Use:** Discussions, parallel investigations, rumors
- **Files:** `src/game/discovery.ts`

### Police Report
- **Real:** B.O. App (generic)
- **Fictional:** _(to define)_
- **Use:** Register resolution of the mystery, close the case
- **Files:** `src/game/discovery.ts`

### Professional Network
- **Real:** LinkedIn
- **Fictional:** _(to define)_
- **Use:** Suspect profiles, accomplices, professional history
- **Files:** `src/game/discovery.ts` (mentioned in URLs)

### iFood
- **Real:** iFood
- **Fictional:** _(to define)_
- **Use:** Food order in the daily routine
- **Files:** `src/game/slices/day.ts`, toast UI

---

## How to Replace

When we create the fictional versions:

1. **Choose names** for each app/site (e.g.: "NeoMail" instead of Gmail)
2. **Search and replace** in the listed files
3. **Update icons** in `src/ui/menu/StoryPreview.tsx` (emojis or lucide-react icons)
4. **Create visual identity** for each app in the OS (icons, colors, layouts)
5. **Adjust texts** to keep consistency with the fictional universe

---

## Discovery Types

Defined in `src/game/discovery.ts`:

```typescript
export type SourceType =
  | 'letter'      // Physical letter
  | 'email'       // E-mail
  | 'message'     // Text message
  | 'forum'       // Online forum
  | 'site'        // Generic site
  | 'file'        // Local file
  | 'note'        // Notepad
  | 'terminal'    // Terminal/console
  | 'photo'       // Photo gallery
  | 'maps'        // Maps/location
  | 'calendar'    // Calendar
  | 'browser'     // Browser history
  | 'cloud'       // Cloud (Drive/Dropbox)
  | 'social'      // Social network
  | 'bank'        // Bank/statement
  | 'uber'        // Ride-hailing app
  | 'boApp';      // B.O. App (resolution)
```

---

## Access Levels

Each discovery has an access level:

- **public:** Visible immediately (box letter)
- **unlocked:** Needs to unlock the notebook with the password
- **search:** Needs to investigate/search actively
- **hidden:** Needs to discover a password or find a hidden file
- **final:** Final resolution (B.O. App)

---

## Next Steps

1. ✅ Create discovery structure by difficulty
2. ✅ Map real apps/sites as placeholders
3. ✅ Implement visualization with accordions
4. 🔲 Implement the apps in the OS (create functional interfaces)
5. 🔲 Create visual identity of the fictional universe
6. 🔲 Replace real names with fictional ones
7. 🔲 Implement clue collection system in the game
8. 🔲 Implement B.O. App filling

---

## Procedural Variation

Each story generates different apps/sites depending on context:

- **Easy (2 discoveries):** Letter + E-mail
- **Normal (4 discoveries):** + Personal notes
- **Hard (7 discoveries):** + Maps + Spreadsheet + Browser
- **Master (12 discoveries):** + Social network + Uber + Calendar + Bank + Terminal

The order and specific apps may vary procedurally in the future (e.g.: sometimes use Uber, sometimes use flight confirmation emails).