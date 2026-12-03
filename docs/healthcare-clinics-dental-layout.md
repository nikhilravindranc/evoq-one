# Dental view: section by section layout plan

Page: `/solutions/healthcare-new/clinics?for=dental`. Once approved and built, the same layout carries over to Solo and Front desk, then to the remaining views.

References studied: CareStack (home, features explorer), Pabau (`/industry/gp-clinic-software/`), SimplePractice (`/specialty/software-for-occupational-therapists/`). We borrow layout patterns only. No copy, no claims, no proof elements (we have no stats, ratings or quotes to show).

Photo picks: `docs/dental-photo-picks.jpg`.

---

## What the references do that we don't

| Pattern | Where | What it gives them |
|---|---|---|
| A person doing the job, with one real piece of product UI on top of the photo | SimplePractice feature blocks, Pabau hero | The photo and the product explain each other |
| Large alternating feature blocks: copy on one side, photo on the other | SimplePractice | Each workflow gets room; no thin cards |
| Explorer with a fixed stage, where the screen runs off the bottom edge | CareStack | Steady height whatever feature is picked |
| Two column comparison card | Pabau ("Challenges" / "The Pabau solution") | Says what is in and what is not, at a glance |
| Closing banner with a collage of product screens, not a stock photo | Pabau | Ends on the product, with no repeat of earlier photos |
| FAQ in a narrow column | Pabau, SimplePractice | Reads well; we pair it with a left column so the width isn't wasted |

---

## 1. Hero

**Now.** An empty treatment room with no people in it. The photo is small, and its four floating icon tiles and two text chips don't show the product.

**Change.**
- Photo: a dentist talking with a patient in the chair (pick "Hero"). Shown wide and whole, about half the width, with rounded corners.
- Replace the icon tiles and both chips with **one real EVOQ card** overlapping the photo's lower left: a compact "Today" list for a dental clinic (three rows such as "09:00 Check up, Dr. Patel, Checked in"). It is drawn from the Today screen with the dental sample words.
- Copy column unchanged (headline A, line, two buttons). Hero stays short, about 520px.

## 2. Booking to recall (replaces the three outcome cards and the path row)

**Now.** Three thin cards with photos that don't match their claims: an x-ray photo suggests imaging, which we don't offer, and a smile close-up says nothing about patients due back. The path row is plain text under them.

**Change.** A compact five step strip (Booking, Check up, Treatment plan, Check out, Recall) as the section intro, then **three large alternating blocks** in the SimplePractice pattern. Each block has a tinted rounded card, copy on one side and a photo on the other, with one real UI piece on the photo:

| Block | Photo | UI piece on the photo | Links to explorer feature |
|---|---|---|---|
| Booking | Patient booking from her phone at home | Booking page slot: "Check up, Dr. Patel, Tue 10:30" | Patient Access: Booking page |
| Treatment plan | Dentist walking a patient through the plan on screen | "Treatment plan: 3 of 5 steps done" | Practice Operations: Patient record |
| Check out and recall | Front desk with a patient at the counter | "Recall agent: patients due back, listed for review" | Patient Engagement: Agents |

Logic check on block 3: the photo shows a patient at the counter after the visit. That is where a dental clinic checks the patient out and lines up the next check up, so the block covers both. The agent lists patients for review; it does not contact them.

Section title needs new words (the hero already says "check up" and "recall"). I'll bring two options for approval, not change copy on my own.

## 3. Features by solution (explorer)

**Now (after the last fix).** Fixed 540px stage, screen running off the bottom, chips at top right, dark feature list.

**Change.**
- Left rail: 36px icon tiles (active one filled navy), solution name, and "Begin here" as small text instead of a pill.
- Stage: keep the fixed height. Text column shows the solution name and the selected feature's line. The screen keeps its top area in view and fades at the bottom edge, as CareStack does.
- Mobile: rail becomes a horizontal scroller, chips hidden (already done).

## 4. Beside the systems you already use

**Now.** One lonely card with a lot of empty space.

**Change.** A two card comparison in the Pabau pattern, but stated honestly:
- Left (white): **In EVOQ**: front desk, calendar, booking page, patient record with treatment plan steps, recall list, campaigns through your provider, reports.
- Right (tinted): **Stays in your dental system**: charting, imaging, insurance claims.

Same title and line as now.

## 5. Questions

**Now.** The accordion sits on the left 60 percent; the right side is empty.

**Change.** Two columns. Left: title, one line and a "Talk to an expert" link. Right: the accordion at full column width.

## 6. Explore other clinics and roles

**Now.** Three of the four photos are wrong:
- Small clinic is black and white, with a person on the floor.
- Group practice is a blurred corridor.
- Front desk is an empty hotel lobby.

**Change.** Photo cards with matching photos. Each card's photo is also that view's own hero photo later (one face per view):
- Solo practice: practitioner at a desk with a patient (current, keep)
- Small clinic: two clinicians from one team (pick)
- Group practice: managers meeting over laptops (pick)
- Front desk: receptionist at the clinic desk (pick)

Two of the picks are portrait and two are landscape. I'll set the card shape to suit them (4:5 tiles) and source matching shape photos where needed, keeping crops under about 10 percent.

## 7. Closing banner

**Now.** A dental photo that repeats the hero's subject, with a chip on it.

**Change.** Pabau pattern: a dark card with copy and button on the left, and a **collage of three real EVOQ screen cards** on the right (Today, booking page, recall list, all with dental sample words). No photo, so it doesn't repeat the hero and doesn't reuse the main Healthcare page's team photo.

---

## Photos dropped and why

| File | Where it was | Why it goes |
|---|---|---|
| `clinic-dental.webp` | Hero | Empty room, no people |
| `out-dental-2.webp` | Outcome 2 | X-ray light box suggests imaging, which EVOQ doesn't do |
| `out-dental-3.webp` | Outcome 3 | Smile close-up, unrelated to patients due back |
| `care-dental-2.jpg` | Closing | Repeats the hero's subject |
| `next-small.webp` | Small clinic card | Black and white, person on the floor |
| `next-group.webp` | Group practice card | Blurred corridor, says nothing |
| `clinic-hero.webp` | Front desk card | Looks like a hotel lobby |

## Order of work after approval

1. Build the dental view as above, check at 1440, 1024, 768 and 375, then lint and build.
2. You review dental.
3. Carry the layout to Solo and Front desk with their own photos and UI pieces.
4. Then the remaining views.
