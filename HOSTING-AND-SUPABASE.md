# Factory OS — hosting it online and turning on Supabase

The app works with none of this. Do it only if a second person or a second
machine needs the same data.

## A. Put the app on the web

`factory-os.html` is a single file with no build step, so any static host works.
Rename it to `index.html` first.

| Host | How | Cost |
|---|---|---|
| **Netlify Drop** | Go to app.netlify.com/drop, drag the folder in. Live in ~10 seconds. | Free |
| **Cloudflare Pages** | Upload the folder under "Direct Upload". | Free |
| **GitHub Pages** | Push to a repo, Settings → Pages → deploy from branch. | Free |

All three serve over HTTPS, which the app needs — the "link a data file"
feature is disabled on plain `http://`.

Once hosted, the phone in your pocket opens the same URL. On Android/iOS,
"Add to Home Screen" makes it behave like an app.

## B. Supabase

### 1. Create the project
supabase.com → New project. Choose the region closest to you (Singapore or
Mumbai from India). Wait for it to finish provisioning.

### 2. Run the SQL
Open **SQL Editor** in Supabase. In the app, go to **Cloud sync → Step 1 →
Copy the SQL**, paste, run. This creates two tables, an updated_at trigger,
an index, and — importantly — turns on Row Level Security.

### 3. Create a user
**Authentication → Users → Add user.** Email and password. Do this for each
person who will enter data. There is no sign-up form in the app; you create
accounts yourself, which is what you want in a factory.

### 4. Get the keys
**Project Settings → API.** Copy the **Project URL** and the **anon /
publishable** key.

> Never paste the `service_role` key. It bypasses every security rule.
> The app refuses it if it recognises it, but do not rely on that.

### 5. Connect
In the app: **Cloud sync → Step 2**, paste URL + anon key, name the computer,
Save. Then **Test it**. Then **Step 3**, sign in. Then **Sync now**.

Tick "sync automatically" once it works.

## C. How the sync behaves

- Local JSON file remains the source of truth. Supabase is a copy.
- Offline entries queue. "Waiting to go up" on the Cloud sync screen shows how
  many. They upload when the connection returns.
- Two people editing the same entry: the later edit wins. The app compares the
  edit timestamps, not clock order of arrival.
- **Cancel entries, don't delete them, once sync is on.** A cancelled entry
  travels to other machines. A deleted one does not — the other machine still
  has it and will push it back on the next sync.

## D. Free tier limits worth knowing

Supabase pauses free projects after a period of inactivity, and free-tier
storage and bandwidth are capped. For a factory ledger the data volume is
trivial, but the pause behaviour matters — check the current policy at
supabase.com/pricing before you rely on it as your only copy. Keep the linked
JSON file regardless.
