# PowerTech Group of Chicago — Claude Code Handoff

## Project Overview

Client website for PowerTech Group of Chicago. Client contact is **Mick Baran**.
Michael Rodriguez (mdr-digital) builds and maintains the site, writes SEO blog content monthly.

**Live site:** https://www.powertechil.com
**Repo:** `mdr-digital-dev/powertech-groupv2` (v2 is active — not the old `powertech-group` repo)
**Local path:** `/Users/michaelrodriguez/Git_Projects/powertech-groupv2`
**Hosting:** Vercel — auto-deploys from `main` on every push, ~30s build time
**Stack:** Static HTML/CSS/JS, no build step, no package.json

---

## Change-Request Workflow (MANDATORY — since Dec 3, 2026)

Applies to **every** request from PowerTech (Mick Baran mbaran@powertechil.com, Mac Orzel, Santiago Calderon), forwarded or pasted by Michael — even a one-word copy fix. Michael approves everything. **Nothing goes live without two approvals.**

1. **Intake** — one GitHub Issue per ask in `mdr-digital-dev/powertech-groupv2` (split unrelated asks). Body: exact ask quoted, sender, date, links, checklist of individual changes. Label `requested`.
2. **Build** — branch `issue-<n>-<short-slug>` off `main`. Only the requested change: no refactors, no extra edits. If an ask is unclear or contradicts the site, comment on the issue and ask Michael instead of guessing. Open a PR that says `Closes #<n>` and lists what changed.
3. **Preview** — Vercel builds a preview per PR. The link to share is the **Preview** link in the Vercel bot's comment on the PR (`powertech-group-git-<branch>-…vercel.app`): it's public (no login), stays the same for the branch, and updates on every push. Don't use the per-commit hash URL or `_vercel_share` links. Check it builds and loads at desktop and mobile widths. Comment the preview URL + plain-language summary (before/after screenshots if possible) on the issue. Label `in review`.
4. **Approval** — Michael reviews, then sends the link to Mick (label `waiting on Mick`). Merge only when Michael says **both** (a) Mick confirmed and (b) "push it". Either alone is not enough.
5. **Revisions** — same issue, same branch (preview URL stays the same). Re-post the summary.
6. **Push live** — on "push it": merge the PR, confirm the production deploy succeeded and the live page shows the change, label `live`, close the issue, give Michael a one-line summary to forward to Mick.
7. **Undo** — if something looks wrong live, tell Michael and offer to revert the merge or promote the previous Vercel deployment. Never without his OK.

**Rules**
- Never push directly to `main` — every change goes through a PR.
- Never change DNS, domains, env vars, billing, or Vercel project settings.
- "What's open?" → list issues by label: `requested`, `in review`, `waiting on Mick`, `live`.
- Media: link it or add files to `media/`. Never alter video content. Keep large videos hosted (Google Drive or YouTube embed) unless Michael says otherwise. Drive files must be shared "anyone with the link" to embed — if not, tell Michael.
- Never email PowerTech. Michael sends everything.

---

## Key Files

| File | Purpose |
|---|---|
| `styles.css` | All site styles |
| `nav.js` | Navbar, dropdowns, mobile menu, scroll animations, counters |
| `site-config.js` | Sitewide settings in `window.PTG` — Google rating/review count and `ANNOUNCEMENT` (top bar). Loaded right after `<body>` on every page |
| `announce.js` | Renders the top announcement bar from `PTG.ANNOUNCEMENT`; ✕ dismissal saved in localStorage per announcement. `ANNOUNCEMENT: null` = no bar |
| `media/` | Self-hosted video + posters: `powertech-explainer.*` (homepage How It Works), `powertech-managed-it.*` (old Managed IT video, unused) |
| `index.html` | Homepage |
| `access-control.html` | Access control service page |
| `wireless-network.html` | Wireless/network service page |
| `managed-it.html` | Managed IT service page |
| `blog.html` | Blog index |
| `blog-*.html` | Individual blog posts (41 posts as of Dec 2026) |
| `images/us-map.svg` | Hero map SVG (~260 lines) — heavily customized, too large to Read all at once |
| `vercel.json` | CSP headers + clean URL routing (no .html extensions) |
| `api/contact.js` | Vercel serverless function — Turnstile verify + Formspree proxy |
| `logos/` | Partner brand logos (PNG + SVG) |
| `sitemap.xml` | Update when new pages or blog posts are added |

---

## CSS Custom Properties

```css
--navy:       #25323d
--blue:       #48afdb
--blue-light: #6ac3e7
--red:        #cc0000
--white:      #ffffff
```

---

## Factual Rules — Do Not Get These Wrong

**Positioning — NATIONWIDE (Michael, Dec 2026):**
- PowerTech serves businesses **nationwide**. Lead every page, heading, and meta description with nationwide.
- Chicagoland only as HQ: "Headquartered in Arlington Heights, IL." Never "across Chicagoland", "Chicago-area businesses", or town lists in visible copy.
- The 75 IL towns live only on `/about#service-areas` (plus JSON-LD `areaServed`). Blog posts with Chicago SEO slugs are the only exception.
- Before shipping copy: `grep -il "chicagoland\|chicago-area\|suburbs" *.html | grep -v blog-` and check each hit.

**Company facts:**
- Serving clients since **2005** (not 1993 — corrected sitewide Nov 2026)
- UL Listed #1624830-000
- IL PACA Licensed #127-001634
- Address: 838 S. Arthur Ave, Arlington Heights, IL 60005
- Phone: 800-784-1299
- Email: info@powertechgroupofchicago.com

**Access control brands installed:**
- **Brivo, Alarm.com, and Secunet** — the three current brands
- All three are available as on-premise AND cloud-managed
- All three provide the same spec and capabilities
- **Avigilon is NOT a current install brand** — never reference Avigilon as something they install

**IT / Network:**
- PowerTech is a **Verizon business partner** — can provide dedicated business Internet
- Keeps client phones and Internet redundant if primary ISP goes down
- Mention on `wireless-network.html` and `managed-it.html` where relevant

**Media / video:**
- Homepage How It Works: "PowerTech Explainer (updated)" — self-hosted in `media/` (Michael's choice, Dec 2026)
- Managed IT "Watch the Overview": "PowerTech Group — Managed IT Services" — self-hosted in `media/powertech-managed-it-services.*` (moved off the Google Drive embed Dec 2026 because it would not play on Android; Michael's OK). `media/powertech-managed-it.*` is the old, now-unused video
- Security Cameras and Access Control "Watch the Overview" videos: self-hosted in `media/powertech-cctv.*` and `media/powertech-access-control.*` (Michael's OK, Dec 2026, same Android reason)
- New videos: embed Drive or YouTube by default; never edit video content

**Logo:**
- The logo PNG is slightly too dark — CSS compensates: `filter: brightness(1.25) saturate(0.85)` on `.nav-logo-img` and `.footer-logo-img`
- A properly updated PNG has not been provided yet

---

## SEO Conventions — Every Page Must Have

- `<title>` tag
- `<meta name="description">`
- `<link rel="canonical">`
- OG tags: `og:type`, `og:site_name`, `og:url`, `og:title`, `og:description`, `og:image`
- Twitter card tags mirroring OG
- `<meta name="keywords">`
- JSON-LD structured data (LocalBusiness + BreadcrumbList minimum; Service schema on service pages; BlogPosting on blog posts)
- Google Analytics snippet (`G-8HHEC5Z6RH`)

Default OG image: `https://www.powertechil.com/logo-actual.png`

When updating a page's brands or positioning, also update the meta description, OG tags, and keywords — they go stale otherwise.

---

## Blog Post Pattern

Each post is a standalone `blog-*.html` file. Copy an existing post as template.

When adding a new post:
1. Create `blog-[slug]-chicago.html` with full SEO (meta, OG, Twitter, JSON-LD BlogPosting schema, GA)
2. Add to `blog.html` index with "New" badge
3. Optionally point `PTG.ANNOUNCEMENT` in `site-config.js` at the new post (currently `null` — Mick asked to hide the bar)
4. Add to `sitemap.xml`
5. Follow the Change-Request Workflow: issue branch → PR → preview → approval

The old floating blog toast is gone (replaced Nov 2026 by the config-driven announcement bar). To announce something, set `PTG.ANNOUNCEMENT` in `site-config.js`: `{ label, text, short, href, linkText, theme: 'navy'|'red' }`. **Currently `null` — Mick asked (Dec 2026) not to advertise partners like Huntress there.** Don't turn it back on without a request.

---

## Navigation

Two desktop mega-dropdowns (Safety & Security, IT Services), plus Resources and About.
Dropdowns auto-reposition via `requestAnimationFrame` + `getBoundingClientRect` in `nav.js:openMenu()` so they never overflow the viewport.
Active nav link is set dynamically by `nav.js` — no manual `active` class needed in HTML.

---

## Contact Form

`contact.html` uses Cloudflare Turnstile (bot protection) + Vercel serverless function at `/api/contact.js`.
The function verifies Turnstile, validates fields, then proxies to Formspree.

**Required Vercel env vars (set in Vercel dashboard):**
- `FORMSPREE_ENDPOINT` — Formspree form POST URL
- `TURNSTILE_SECRET_KEY` — Cloudflare Turnstile secret key

The Turnstile site key is in `contact.html` (`data-sitekey` attribute).

---

## Hero Map SVG (images/us-map.svg)

~260 lines. Too large to Read all at once — always use `offset`/`limit`, or Grep to find a line number first.

**SVG rendering rule:** Elements render in document order — later = on top. The HQ `<g>` must always be the last element so nearby Chicago dots don't layer over it.

**Current state (live):**
- Transparent background, dark slate state fills `#2d4356`
- Radial glow gradient (`bgGlow`) over midwest
- 20 animated connection arcs from HQ to client cities — `stroke-dashoffset` draw-on, staggered 0–0.5s delays
- `prefers-reduced-motion`: arcs shown fully drawn, no animation
- HQ marker: pulse (r=28) + core (r=13) + white ring (r=18) + "HQ · Arlington Heights, IL" text label

---

## Working with Large Files

```
# SVG or any large file — read in chunks
Read file_path offset:1 limit:20        # read opening block
Grep pattern to find the line you need  # then jump to it
Read file_path offset:<line> limit:15   # read just that area
Edit the specific section
```

---

## Common Task Checklists

**Update copy on a service page:**
1. Read the file first (required before Edit will work)
2. Edit the section
3. Update meta description + OG tags if brand/product info changed
4. Follow the Change-Request Workflow: issue branch → PR → preview → approval

**Add a new blog post:**
1. Copy existing `blog-*.html` as template, rename to `blog-[slug]-chicago.html`
2. Update all meta, title, OG, JSON-LD BlogPosting schema, GA snippet
3. Add card to `blog.html` with "New" badge
4. Optionally point `PTG.ANNOUNCEMENT` in `site-config.js` at the new post
5. Add URL to `sitemap.xml`
6. Follow the Change-Request Workflow (issue → branch → PR → preview → approval)

**Sitewide fact check:**
```bash
grep -r "1993" *.html          # should return nothing
grep -r "Avigilon" *.html      # only camera mentions are OK (about.html, camera blogs, homepage logo strip) — never as an access control brand
```
