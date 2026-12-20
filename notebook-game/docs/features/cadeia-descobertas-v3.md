# Final Fixes — Discovery Chain v3

**Date:** 12/19/2026  
**Modified files:**
- `src/game/story.ts` (genders, professions, coordinates)
- `src/game/discovery.ts` (verb agreement, genders, coordinates, kinship)

---

## ✅ Portuguese Fixes

### Problem: Incorrect verb agreement
Sentences were mixing "I will" (future) with verbs conjugated in the past:
- ❌ "I will left everything behind"
- ❌ "I will have to changed my name"
- ❌ "I left everything behind"

### Solution
Replaced all problematic sentences with correct versions:
- ✅ "I will have to do something drastic"
- ✅ "I made a hard decision"
- ✅ "I needed to make a drastic decision"
- ✅ "I ended up having to make a hard decision"

**Fixed sentences:**
1. Email: "I needed to make a drastic decision" (instead of "I ${whatHappened}")
2. Note: "I will do whatever it takes" (instead of "I will ${whatHappened}")
3. Message: "I will have to do something drastic" (instead of "I will have to ${whatHappened}")
4. Note: "I made a hard decision" (instead of "Now I ${whatHappened}")

---

## ✅ Genders and Agreement

### Problem
Texts used "my" as a placeholder:
- ❌ "Henrique Salles, my psychologist"
- ❌ "my boss"

### Solution
Gender system implemented:

```typescript
interface StoryData {
  senderGender: 'male' | 'female';
  villainGender: 'male' | 'female';
  accomplice?: { 
    name: string; 
    profession: string; 
    gender: 'male' | 'female' 
  };
}

const PROFESSIONS = [
  { male: 'accountant', female: 'accountant' },
  { male: 'psychologist', female: 'psychologist' },
  { male: 'lawyer', female: 'lawyer' },
  // ... etc
];
```

**Helper function:**
```typescript
function possessive(gender: 'male' | 'female'): string {
  return gender === 'male' ? 'my' : 'my';
}
```

**Result:**
- ✅ "Henrique Salles, **my** psychologist"
- ✅ "Vanda Moreira, **my** psychologist"
- ✅ "Letícia Nunes, **my** boss"
- ✅ "Ricardo Fonseca, **my** lawyer"

---

## ✅ Photos with Coordinates

### Improvement
Photo metadata now shows **GPS coordinates** instead of the readable place.

**Before:**
```
Metadata:
Date: March 14
Time: 23:14
Location: in the building parking lot
```

**Now:**
```
Metadata:
Date: __March 14__
Time: 23:14
GPS coordinates: __-23.5505, -46.6333__

[Use Maps to see the exact place]
[Last photo taken with this device]
```

### Implementation
```typescript
const LOCATIONS = [
  { text: 'in the building parking lot', coords: { lat: -23.5505, lng: -46.6333 } },
  { text: 'at the bus station', coords: { lat: -23.5255, lng: -46.6392 } },
  { text: 'in the apartment itself', coords: { lat: -23.5629, lng: -46.6544 } },
  // ... etc
];

interface StoryData {
  where?: string;              // readable text
  whereCoords?: { lat: number; lng: number }; // coordinates
}
```

**Player flow:**
1. Finds a photo with GPS coordinates
2. Opens Google Maps (app on the notebook)
3. Enters the coordinates
4. Maps reveals the exact place: "in the building parking lot"

---

## ✅ Kinship Discovery

### Problem
How does the player discover that the person is a "brother", "cousin", "neighbor", etc.?

### Solution
A new discovery **always present** after the letter, with 3 variations:

#### Variation 1: Printed photo (physical)
```
📷 Old photo
Location: Inside the box (printed photo)

Printed photo found together with the letter

Old Site, 3/15/2024

On the back, handwritten:
"__Marina__, __sister__, always present."

[Last memory in common]
```

#### Variation 2: Additional note
```
📝 Additional note
Location: Inside the box (together with the letter)

Handwritten note (found together with the letter):

"Remember Old Site? You were __my cousin__.
I could always count on you."

— Marina
```

#### Variation 3: Phone contact
```
💬 Phone contact
Location: WhatsApp (contact list)

Contact saved in WhatsApp:

__Marina__ (__ex-girlfriend__)
Last message: 3 weeks ago

"I will reach out if I need to."

```

### Metadata
```typescript
const RELATIONSHIPS = [
  { text: 'brother', reveals: 'kinship' },
  { text: 'sister', reveals: 'kinship' },
  { text: 'cousin', reveals: 'kinship' },
  { text: 'best friend', reveals: 'friendship' },
  { text: 'ex-boyfriend', reveals: 'past relationship' },
  { text: 'coworker', reveals: 'work' },
  { text: 'neighbor', reveals: 'neighborhood' },
];
```

---

## Discovery Summary

### Always Present
1. **Box letter** (public) → Password
2. **Kinship** (public or unlocked) → Relation with the person (photo, note or contact)

### By Difficulty
- **Easy:** + Email OR Note → Culprit
- **Normal:** + Message/Email + File/Note → Suspect + Profession + Motives
- **Hard:** + 3 app variations → Date + Place (coordinates via photo) + Method + Accomplice
- **Master:** + 2 complete variations → False clue + Current location + Decisive proof

---

## Complete Example (Master)

```
1. ✉ Box letter (public)
   "If this box reached you..."
   Reveals: Notebook password

2. 📷 Old photo (public)
   "Marina, sister, always present."
   Reveals: Kinship (sister)

3. 📧 Initial email (unlocked)
   "Henrique Salles, my accountant, is involved..."
   Reveals: Suspect (correct gender)

4. 📄 Text file (search)
   "It was about money, blackmail and jealousy."
   Reveals: Motives (organic text)

5. 📷 Photo with metadata (search)
   "GPS coordinates: -23.5505, -46.6333"
   Reveals: Date + Coordinates (needs to use Maps)

6. 📄 Hidden spreadsheet (hidden)
   "erasing bank records"
   Reveals: Method

7. 🔍 Browser history (search)
   "linkedin.com/in/otavio-braga"
   Reveals: Accomplice (Otávio Braga, lawyer)

8. 📱 Twitter (search)
   "False clue: an ex with a history of threats"
   Reveals: False suspect + Truth

9. 🚗 Uber (search)
   "Final destination: Portugal"
   Reveals: Current location

10. 💳 Bank (hidden)
    "PIX sent: Henrique Salles, R$ 15,400.00"
    Reveals: Suspicious transfers

11. ⌨ Terminal (hidden)
    "cat hidden_spreadsheet.xlsx"
    Reveals: Decisive proof

12. 🚔 B.O. App (final)
    All answers underlined
```

---

## Next Steps

1. 🔲 Test visually (user)
2. 🔲 Implement Maps app with coordinate search
3. 🔲 Implement clue collection system during gameplay
4. 🔲 B.O. filling interface
5. 🔲 Replace real names with fictional ones from the universe