# Targeted Mobile Readability Fix

Applied after reviewing the three mobile screenshots supplied by the client.

## Changes
- Reworked the subscription empty-state card into a two-column mobile grid: icon + full-width copy, followed by the help link below the copy. This prevents the title and description from being compressed between the icon and the link.
- Reworked exam collection metadata on mobile into three full-width label/value rows. Bengali labels such as “পরীক্ষার তারিখ”, “সময়”, and “পূর্ণমান” stay on one line.
- Darkened the exam metadata labels and values and applied medium font weights (600/650), avoiding an overly bold appearance.
- Kept the existing desktop layout and branding unchanged; the new rules apply only at 720px and below, with a small-screen adjustment at 390px.

## Verification note
The changes are CSS-only. A full Next.js build still requires dependencies to be installed in the project environment (`npm install` followed by `npm run build`).
