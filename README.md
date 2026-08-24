# Sijo Poulose — Portfolio Site

A static portfolio site with a free content-editing panel (Decap CMS) so you
can add or change projects yourself, with no coding required after setup.

## What's in here

```
index.html            the site itself
style.css              all styling
app.js                  renders everything from content/projects.json
content/projects.json   your profile info + every project (edit via /admin)
assets/images/          all project images, organized by project
assets/videos/          the 4 self-hosted video files (mp4)
admin/                  the content editor (Decap CMS)
build_data.py            (reference only — the script that generated the
                          original projects.json; you won't need to run this
                          again once the CMS is set up)
```

---

## Part 1 — Put this on GitHub

1. Go to github.com → **New repository** → name it e.g. `sijo-portfolio` →
   keep it **Public** (needed for the free hosting tier) → Create.
2. On your computer, unzip this folder, then in a terminal inside it run:
   ```
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/sijo-portfolio.git
   git push -u origin main
   ```
   (Replace `YOUR-USERNAME` with your GitHub username.)

   No terminal experience? GitHub also lets you drag-and-drop the files
   directly on the repo page ("uploading an existing file") — a bit more
   clicking but works fine for a one-time upload.

---

## Part 2 — Host it free on Netlify

1. Go to **netlify.com** → sign up (use "Sign up with GitHub" — it's the
   same account, one click).
2. **Add a new site → Import an existing project → GitHub** → pick your
   `sijo-portfolio` repo.
3. Build settings: leave **everything as default** (no build command needed
   — this is a plain static site). Click **Deploy**.
4. In ~30 seconds you'll get a live URL like `random-name-123.netlify.app`.
   You can rename it: **Site settings → Change site name** to something
   like `sijopoulose.netlify.app`. Also free.
5. (Optional, later) If you buy a real domain like `sijopoulose.com`, you
   can point it at Netlify for free — **Site settings → Domain management**.

Your site is now live. Send that URL to recruiters.

---

## Part 3 — Turn on the editor (Decap CMS)

This gives you a private page at `yoursite.netlify.app/admin` where you can
log in and add/edit projects through a form — no code.

1. In Netlify: **Site settings → Identity → Enable Identity**.
2. Still under Identity settings: **Registration → set to "Invite only"**
   (so random people can't sign up to your admin panel).
3. Scroll to **Services → Git Gateway → Enable Git Gateway**. This is what
   lets the CMS save changes back to your GitHub repo on your behalf.
4. Go to the **Identity** tab (top nav in Netlify, for that site) →
   **Invite users** → enter your own email.
5. Check your email → click the invite link → it'll take you to
   `yoursite.netlify.app/admin` → set a password.
6. You're in. From now on, go to `yoursite.netlify.app/admin` any time,
   log in, and:
   - Click **Portfolio Content → Profile & Projects**
   - Scroll to **Projects** → **Add Project** to add a new one, or click
     an existing project to edit/delete it
   - Fill in the fields (title, category, images, tools used, etc.) —
     each field has a hint explaining what it does
   - Click **Publish** — the live site updates automatically in under a
     minute

---

## Adding a new project — quick reference

- **Slug**: a unique short id, no spaces, e.g. `summer-sale-2027`. Never
  shown publicly, just needs to be different from every other project.
- **Category**: `flyers`, `branding`, `digital`, or `video`. This controls
  which filter tab it shows up under, and `video` also changes how it's
  displayed (as a playable video instead of a click-to-zoom image).
- **Cover image**: what shows on the card in the grid.
- **Gallery images**: every page you want visible when someone clicks to
  view the full project. Add as many as you like — the viewer will let
  people flip through them with a page counter.
- **Featured**: turn this on for your 3–4 best projects — they get a big
  spread near the top of the site instead of a small grid card. Don't
  overdo it; 3–4 is the sweet spot.

## Adding a new video

The recommended way: upload your video to **YouTube as "Unlisted"**
(not Public, not Private) — unlisted means it won't show up in search or
on your channel, only people with the link can see it.

1. Upload to YouTube, set visibility to **Unlisted**.
2. Copy the video ID from the URL: `youtube.com/watch?v=`**`THIS_PART`**
3. In the CMS, paste that into the project's **Video → YouTube Video ID**
   field. Leave "self-hosted video file" empty.

This keeps your site small and fast. The "self-hosted video file" option
still works if you'd rather not use YouTube, but keep those files small
(under ~5MB) since large videos will slow the whole site down for visitors.

---

## Troubleshooting

- **Site looks broken / shows "Could not load project data"** — this
  happens if you open `index.html` directly by double-clicking it (as a
  `file://` URL). It only works when served over `http(s)://`, which is
  exactly what Netlify does automatically. Don't test by double-clicking
  the file — use the live Netlify URL, or run a local server if testing
  on your computer (`python3 -m http.server` in this folder, then visit
  `localhost:8000`).
- **/admin page won't log in** — double check Identity + Git Gateway are
  both enabled (Part 3, steps 1–3), and that you used the invite email
  link rather than trying to sign up directly.
- **Changes published in /admin but the live site didn't update** — give
  it ~60 seconds (Netlify rebuilds automatically); check the **Deploys**
  tab in Netlify to see if a build is running or failed.
