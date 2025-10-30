# Aurora Band Highlights — Static One‑Pager

This folder is ready to upload directly to **Vercel** (Dashboard → Add New → Project → **Upload**). No build step, no frameworks.
Your site URL will look like `https://<project-name>.vercel.app`. Use a project name like **auroraw-muse**.

## How to replace content

1. **Hero photo**: Replace `/assets/photos/photo1.jpg` with your stage portrait (4:5 vertical, ~1200x1500 JPG, <= 300KB).
2. **Video**: In `index.html`, find `VIDEO_ID` and paste your YouTube ID (or replace the iframe with a `<video src="/assets/live-cut.mp4" controls>` if you want a local file). Keep it ≈60s.
3. **Gallery photos**: Replace files in `/assets/photos/`. Filenames can stay `photo1.jpg`...`photo12.jpg` or add more images following the same pattern and copy/paste `<img>` elements in the `#gallery` section.
4. **Email**: Search `yourname@domain.com` in `index.html` and replace.
5. **Theme**: Click the BW/PG pill on the top-right to toggle **Black‑White** vs **Pink‑Gold**. You can also force a theme via URL query: `?theme=bw` or `?theme=pink`.
6. **SEO/OpenGraph**: Replace text in `<meta>` tags in `index.html`. The share preview uses `/assets/og-image.jpg` — replace it with your own.

## Performance tips
- Resize images before upload. Aim for widths of 1600px for landscape and 1200px for portrait. JPG quality 70–80% is fine.
- All photos use lazy-loading. Keep your first image (photo1.jpg) as the hero and reasonably small for a fast First Paint.

## Deploy to Vercel (Upload ZIP)
- Zip this folder, then in Vercel: **Add New → Project → Upload**, select the ZIP, wait for deploy, done.
- You can rename the project to `auroraw-muse` in Vercel so the URL becomes `https://auroraw-muse.vercel.app`.

## Credits
Design: minimalist grid, admissions skim in 60–90s. Two color themes: BW and Pink‑Gold.
