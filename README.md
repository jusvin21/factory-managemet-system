# Harsha Enterprises — Factory OS

Single-file production and job work ledger. No build step, no framework, no
dependencies. Works offline; syncs to Supabase when you want it to.

## Deploy on Vercel

1. Push this folder to a GitHub repo (Private is fine).
2. vercel.com → **Add New → Project** → import the repo.
3. **Framework Preset: Other.** Leave Build Command and Output Directory empty.
4. Deploy.

That is the whole deployment. `vercel.json` handles clean URLs and stops the
service worker from being cached, which otherwise makes updates take days to
appear.

Any static host works identically — Cloudflare Pages, Netlify, GitHub Pages.
Nothing here is Vercel-specific except `vercel.json`, which other hosts ignore.

## Files

| File | What it does |
|---|---|
| `index.html` | The entire application |
| `sw.js` | Service worker. Caches the app so it opens with no internet |
| `manifest.webmanifest` | Makes it installable on phone and desktop |
| `manifest-cutter.webmanifest` | Same, for the cutter app at `/cutter` |
| `icon.svg`, `icon-*.png` | App icons |
| `vercel.json` | Clean URLs, security headers, no-cache on the service worker, and the `/cutter` address |

## After the first deploy

- **Install it.** Chrome/Edge show an install icon in the address bar. On
  iPhone: Share → Add to Home Screen. It then opens without browser chrome.
- **Offline works from the second visit onward.** The first load has to come
  from the network to populate the cache.
- **Set up Supabase** from inside the app: Cloud sync → Steps 1 to 4. Full
  instructions in `HOSTING-AND-SUPABASE.md`.

## Updating it

Push a change to GitHub. Vercel redeploys automatically. Open devices show a
bar saying a newer version is ready — one click reloads into it. Nobody is
ever silently stuck on an old copy.

## Choosing where the record lives

**Cloud sync → Step 4** offers two modes.

- **File on this PC** (default) — the local JSON file is the record, Supabase
  is a copy. Right when the internet is unreliable.
- **Supabase** — Supabase is the record. Entries push up within a second of
  saving, the app stops asking you to keep a file, and clearing the browser
  loses nothing. Right when you are reliably online.

In Supabase mode the browser still holds a working copy. That is not a second
database; it is the buffer that holds an entry between pressing Save and the
server confirming it, so nothing is lost if a request fails. It is overwritten
from Supabase on every sync.

## Monthly schedule

**Schedule → Import company schedule** takes the sheet the company sends (.xlsx or .csv).

- The header row and columns are found by name, not position, so the format can change from month to month. If the quantity column is unclear, the preview lets you pick it.
- The target is that month's **TOTAL SCHEDULE**. Backlog and safety stock are shown for information only.
- Nothing is saved until you press **Save schedule** in the preview.
- Importing a new month closes the previous one on its start date. The old month's shortfall is recorded as "closed short" and is **not** carried forward. Pieces already in making keep counting toward the new month.
- Importing the same month again is a **revision**: quantities update, the start date stays.
- Achievement % counts each model only up to its requirement, so surplus on one model never hides a shortage on another. Packed % and dispatched % are shown side by side.

## Part numbers (SLD ↔ Harsha)

Factory entries always use the Harsha part no. **Schedule → Part numbers** holds the SLD ↔ Harsha list.

- Import your list once (.xlsx/.csv with an SLD column and a Harsha column).
- Every schedule that has both columns adds its pairs automatically.
- A schedule with only SLD numbers is converted using this list. Any SLD number it doesn't know is shown in the preview, so you can type its Harsha code once; the link is remembered.

## Dispatch

**Dispatch** records goods leaving for the customer: one challan or invoice, many lines. Each line comes either **straight to order** (pieces packed for order) or **from the rack**, and the app blocks dispatching more than is waiting.

## Cutter app

The same deployment opened at `/cutter`. The cutter sees the models still to cut, enters a number on a keypad and saves. He cannot see payments, the karigar ledger or rates.

1. In Supabase → Authentication → Users, create a user for the cutter (tick Auto Confirm).
2. In Factory OS → **Cloud sync → Step 1b**, enter the admin emails (you and your father) and the cutter's email. Copy the SQL, run it in the Supabase SQL editor, and confirm the last line lists your admin emails.
3. **Cloud sync → Step 6 → Copy cutter setup link**, then open it on his phone. He signs in with his own email and password once.

Step 1b adds the admins **before** it replaces the old "signed in only" rules, so nobody is locked out. It is safe to run again, for example when you add a second cutter.

## Data safety

- Local browser storage holds a live copy at all times.
- On Chrome/Edge, **Backup & data → Link data file** writes a real `.json` to
  disk on every entry. Put that file in a Drive or OneDrive folder.
- Supabase, if enabled, is a third copy — and the only one that reaches a
  second device.
- Cancel entries rather than deleting them once sync is on. Cancellations
  travel between devices; deletions do not.

## Licence

Private, internal tool. Not for redistribution.
