# Effective Lifestyle Solutions website concept

Astro site for a Chicago psychology practice. Static, no trackers or forms of its own. Booking, messages and the client portal run on the practice's SimplePractice account.

## Commands
- `npm run dev`: work locally on port 4350
- `npm run concept`: build the GitHub Pages preview (hidden from search engines, review marks on) and check links
- `npm run check`: build for the real domain and check links

## Where things live
- `src/data/practice.ts`: phone, address, hours, prices, evaluations, SimplePractice IDs
- `src/data/confirm.ts`: details the practice still needs to confirm
- `src/data/walkthrough.ts`: how those details are grouped for the walkthrough at `/review/`, and the Google Form its notes go to
- `src/scripts/booking.ts`: opens the SimplePractice window
- `RESEARCH.md`: design evidence. `CREDITS.md`: photo sources

## SimplePractice
The booking and message buttons use SimplePractice's own widget for outside websites, with the practice's public widget IDs. Nothing from SimplePractice loads until a click, because its window runs its own analytics. If it cannot load, the button is a normal link.

SimplePractice says the widget needs the Plus plan. Before launch, copy fresh code from Settings > Scheduling and inquiries > Widgets and compare the IDs.

## Launch checklist
1. Clear every item in `/review/`.
2. Disconnect the custom domain in SimplePractice, then test booking, messages and the portal again.
3. Change only the web records (`www` and the root). Leave the MX and TXT records alone: they run the practice's Microsoft 365 email.
4. Switch the workflow to `npm run check` and add `public/CNAME`.
