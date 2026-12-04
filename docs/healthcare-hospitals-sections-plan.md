# Hospitals page: three sections, improved

> On hold: the page it changes was reverted to the older version on 2026-12-04.

Status: plan for approval, with a mockup shown in the conversation. Nothing is built yet. The Hospitals page stays a single page, and the wording stays as in `docs/healthcare-hospitals-final-plan.md`. Only the layout of three sections changes. (The idea of one page for each setting was dropped on 2026-12-04, see `docs/healthcare-hospitals-views-plan.md`.)

## 1. Pick the problem to start with

- **Today:** six plain text rows with a solution tag.
- **New:** a picker. The six problems stay as a list on the left, each with an icon. Choosing one shows the matching real app screen on the right, with the solution name and the same one line under it. The first problem is selected when the page opens.
- **Screens, from the app:** Referrals get lost, the referral flow. Schedules clash, the Calendar. Patients cannot find an open slot, online booking. Payments are chased by hand, Billing. Patients miss follow up visits, Follow ups. Enquiry sources are unclear, Marketing Insights.
- **Behaviour:** click or keyboard, no autoplay. On a phone the list sits above the screen. The words are unchanged.
- **Build:** a small client component with the existing app screens (as used on the Clinics page), shown in neutral sample words.

## 2. Pilot, extend, connect

- **Today:** a tinted box holding three plain cards.
- **New:** a timeline. Three round markers with icons sit on a dashed line, and a short card sits under each (Pilot, Extend, Connect). The note "We plan the rollout with you during the demo." sits under the line. No box around it.
- **Build:** CSS only, and the existing icons. The words are unchanged.

## 3. Final call to action

- **Today:** a plain gradient box with the heading, the button and a link.
- **New:** the same box, with three real app screens (Calendar, referral flow, Invoice) overlapping on the right, as on the Clinics closing. The heading, line, button and the "Run a clinic?" link are unchanged.
- **Build:** the screens use the same overlapping layout as the Clinics closing, written as a small local component. On a phone the screens are hidden and the box keeps its text and button.

## 4. Checks

- The three sections at 1440, 1024, 768 and 375 wide, for wrapping and overflow.
- Keyboard use on the picker, and reduced motion.
- No new copy, so the copy rules are unchanged. The sample words on the screens are checked against the neutral theme.
- `tsc`, lint on changed files, and `npm run build` with the dev server stopped first.
- Commit and push to master only when you ask. The earlier Hospitals page rebuild and the security section are still uncommitted and would go in the same commit.
