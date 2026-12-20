# Fixes and Improvements — Discovery Chain v2

**Date:** 12/19/2026  
**Modified files:**
- `src/game/discovery.ts` (completely rewritten)
- `src/ui/menu/StoryPreview.tsx` (underline rendering)
- `src/styles/menu.css` (underline styles)

---

## Implemented Fixes

### 1. ✅ Verb agreement fixed
**Problem:** "I changed" mixed forms  
**Solution:** All texts now use the correct verbal form of the verb in the infinitive:
- "I **changed** my name" → "I **${story.whatHappened}**" (already conjugated by the generator)

### 2. ✅ Source variations in ALL modes

#### Easy mode (before: always email)
Now alternates between:
- **Email** (50%)
- **Note in Notepad** (50%)

Each with 3 text variations.

#### Normal mode (before: always email + notes)
Now alternates between:
- **Email + Notes** (50%)
- **Message (WhatsApp) + Text file** (50%)

Each with multiple text variations.

#### Hard mode (before: fixed Maps + Spreadsheet + Browser)
Now 3 complete variations:
- **Variation 1:** Maps Timeline + Spreadsheet + Browser
- **Variation 2:** Calendar + File + Message
- **Variation 3:** Photo with metadata + Terminal + Social media post

#### Master mode (before: fixed Social + Uber + Calendar + Bank + Terminal)
Now 2 complete variations:
- **Variation 1:** Twitter + Uber + Calendar + Bank + Terminal
- **Variation 2:** Forum + Drive/Cloud + Site/news + Message + Backup file

### 3. ✅ Underline on points of interest

Function `underline(text)` marks important passages:
- `__text__` → rendered as `<u>text</u>` (yellow underline)

**Underlined examples:**
- Letter: `__The initials of "Old Site"__`
- Email: `__Henrique Salles__, my __accountant__`
- Maps: `__March 14__`, `__in the building parking lot__`
- Uber: `Final destination: __Portugal__`
- Bank: `__R$ 15,400.00__`
- Terminal: `cat __hidden_spreadsheet.xlsx__`
- Report: **ALL answers highlighted**

### 4. ✅ Report with highlights

The Police Report now highlights **all answers**:

```
Reporter: __You__
Subject: Disappearance of __Marina__ (__sister__)

CASE SUMMARY:

__Marina__ __changed her name and went to live in another country__.

Motives: __money, blackmail and jealousy__.

Responsible: __Henrique Salles__ (__accountant__ of Marina).
Method: __erasing bank records__.
Accomplice: __Otávio Braga__ (__lawyer__).

False clue: __an ex with a history of threats__ (__was abroad and has an alibi__).

Current location: __Portugal__.
Decisive proof: __the hidden spreadsheet "Backup_2019"__.

__B.O. registered successfully.__
```

### 5. ✅ Motives in organic text (no longer a list)

**Before:**
```
Motives:
1. money
2. blackmail
3. jealousy
```

**Now:**
```
Everything revolved around __money, blackmail and jealousy__.
```

Variations:
- 2 motives: "X and Y"
- 3 motives: "X, Y and Z"
- 4+ motives: "X, Y, Z and W"

### 6. ✅ Text variations in the letter

4 different variations:
1. "If this box reached you, it is because I could not come back."
2. "If you are reading this, something went wrong."
3. "I need you to keep this. If I disappear, look for the answers here."
4. "If this box arrived, it is because I could not come back in time."

### 7. ✅ Text variations in emails and messages

Each source now has 2-3 variations of subject and body:
- **Emails:** "If something happens to me" / "I need to tell the truth" / "The person behind this"
- **Messages:** multiple variations of time and text
- **Notes:** different titles and formats

---

## Variation Summary by Difficulty

| Mode | Total discoveries | App/site variations | Text variations |
|------|-------------------|---------------------|-----------------|
| **Easy** | 2 | 2 (email OR note) | 3 each |
| **Normal** | 4 | 2 (email+note OR msg+file) | 3 each |
| **Hard** | 7 | 3 (maps+spreadsheet+nav OR cal+file+msg OR photo+term+social) | multiple |
| **Master** | 12 | 2 (social+uber+cal+bank+term OR forum+cloud+site+msg+file) | multiple |

---

## Source Types Now Used

✅ **Used:**
- `letter` (letter)
- `email` (email)
- `message` (WhatsApp)
- `note` (Notepad)
- `file` (.txt file, spreadsheet)
- `maps` (Google Maps Timeline)
- `calendar` (Google Calendar)
- `browser` (browser history)
- `social` (Twitter/X)
- `bank` (bank statement)
- `uber` (ride history)
- `terminal` (logs/commands)
- `photo` (gallery with metadata)
- `cloud` (Google Drive)
- `site` (news portal)
- `forum` (ForumBR)
- `boApp` (final B.O.)

❌ **Not used yet:** none! All 17 types are in use.

---

## Complete Example (Master — Variation 2)

```
1. 📧 Initial email (unlocked)
   "It was __Henrique Salles__, who was my __accountant__."

2. 📄 Text file (search)
   "It was about __money, blackmail and jealousy__. Those were the reasons."

3. 🗺 Maps Timeline (search)
   "__March 14__, 23:14 — 23:47, __in the building parking lot__"

4. 📄 Hidden spreadsheet (hidden)
   "__erasing bank records__"

5. 🔍 Browser history (search)
   "__linkedin.com/in/otavio-braga__"

6. 🌐 Forum (search)
   "False clue: __an ex with a history of threats__"

7. ☁ Google Drive (hidden)
   "I will be in __Portugal__"

8. 🔗 News portal (search)
   "__Lawyer Otávio Braga investigated__"

9. 💬 Archived message (hidden)
   "It is in __hidden spreadsheet 'Backup_2019'__"

10. 📄 Final backup (hidden)
    "Full summary underlined"

11. 🚔 B.O. App (final)
    "All answers __highlighted__"
```

---

## Visual Style

Underlines appear in:
- **Color:** `#ffd966` (yellow)
- **Thickness:** 1px
- **Offset:** 2px
- **Font:** `'Courier New', monospace` (in contents)

---

## Next Steps

1. 🔲 Test visually in the game (user)
2. 🔲 Implement functional apps in the OS
3. 🔲 Clue collection system during gameplay
4. 🔲 B.O. filling interface
5. 🔲 Replace real names with fictional ones