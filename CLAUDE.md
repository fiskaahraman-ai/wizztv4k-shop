# wizztv4k.shop: new project

- Status: **new project**, built by the domain pipeline (see ../../CLAUDE.md).
- Brand (domain without extension): **WizzTV**. Write it as a readable brand name (for example "exampleiptv" becomes "Example IPTV") and use exactly that spelling everywhere, and as the <Brand> argument of qa-check.
- Domain: **wizztv4k.shop**. Canonical URL: **https://www.wizztv4k.shop** (always www, playbook §13).
- WhatsApp number: **+212753936672** (wa.me link: https://wa.me/212753936672). Never show the number as visible text (QA rule); use it only in WhatsApp links.
- Number given on 2026-12-20 from numbers.md.
- Movie & series posters section: **NO, this site has no poster section at all** (about 75% of sites have it, so they don't all look alike).
- Images: mix freely from the whole pool (C:\pr\aagent atoumiotn\images and all its subfolders, C:\pr\aagent atoumiotn\design-library, the public/ image folders of the projects in C:\pr\aagent atoumiotn\bases and C:\pr\aagent atoumiotn\finished-sites), a mix no other site has; be creative in the design.
- Channel/player screenshots: a horizontal scrolling strip with smaller images (never a big grid), lightbox on click.
- Training file: C:\pr\aagent atoumiotn\IPTV-SITE-PLAYBOOK.md
- Pipeline folder (<PIPELINE_DIR>): C:\pr\aagent atoumiotn

## Main session assignments (Dec 20 2026 run)
- Language: English (US spelling). Prices: owner's normal list in USD ($35 / $49 / $69 for 1 screen; 2 screens $63 / $88.20 / $124.20; 3 screens $105 / $147 / $207; lowest $5.75/mo), 40,000+ channels, 200,000+ VOD.
- Brand: research it (owner's sheet: "wizztv", variants wizztv, wizz tv); likely "WizzTV" or "Wizz TV": decide from brand-check + search, record in seo-keywords.md. Trademark check done by the main session (Dec 20): Wizz Air is an airline and the pending WIZZ class 38 mark is a messaging app; no TV product of that name: build. Guard: never mention Wizz Air or the Wizz app, no airplane/travel imagery, no pink/purple Wizz-Air-like colours.
- Theme: DARK graphite: page #111317, alt section #181B21, text #E9ECEF, main lime #B8E62E (buttons with dark text, thin rules; never as glow), secondary silver #AEB6C2. Fonts: Sora (headings, variable) + Instrument Sans (body).
- Hero: real Pexels/Unsplash photo (no player capture exists), FULL-WIDTH: a big TV with a vivid, sharp picture in a dark room (no people needed), soft dark gradient from the left, text + 2 buttons LEFT and low, facts row. Different shoot from every hero in hero-used.md. Reserve it at once.
- Posters: NO (no poster section at all).
- Creative signature (pick 1-2, note the final choice here): CSS scroll-driven "focus pull" (an image goes from soft to sharp as it scrolls into view, static sharp fallback, off under reduced motion) + View Transitions on the settings-card generator; never on the LCP image.
- Port: 3102.

## Marketing DNA
- Audience: owners of big 4K TVs and projectors (55"+ screens, home-cinema corners) who care about picture quality and have been sold "4K" that looked soft.
- Promise + proof: sharp 4K where the source is 4K, with honest labels and the exact player settings that keep it sharp (proof: quality labels per category on /channels/ (4K / FHD / HD), a speed-to-quality table, the settings card).
- Enemy: "4K" stickers on blurry, upscaled streams, and default player settings that throw quality away.
- Levers: specificity (resolutions, Mbps, frame rates), authority (settings guides per device), honesty as a differentiator (what is 4K and what is FHD).
- Framework: FAB (feature -> advantage -> benefit on screen); secondary: comparison tables.
- Voice: crisp AV reviewer. Rules: numbers before adjectives; short declarative sentences; explain one technical term per paragraph at most, in plain words; never "insane / crystal-clear / mind-blowing". Example lines: "4K needs about 25 Mbps. Here is how to check yours." "Turn on hardware decoding first; it fixes most soft pictures."
- Offer framing: 4K included in every plan, best value on 12 months ($5.75 a month).
- Signature conversion element: 4K settings card: choose device + player app -> the exact settings to change (decoder, buffer, resolution, frame-rate match) as a short card to follow or save, with a WhatsApp button prefilled "send me the 4K settings for <device>". On home (teaser) and /features/ or /setup/ (full).
- CTA style: confident and technical: "Get my 4K settings", "See the 4K plans", "Check my speed"; one primary per section.
- Content angle: picture quality (4K vs FHD, bandwidth, player settings, TV settings).
- Visual mood: dark graphite cinema, lime accents, Sora + Instrument Sans, big-TV-in-a-dark-room photo.
- Snippet flavour: quality-led ("4K IPTV with honest quality labels", "the settings that keep 4K sharp") with the price or the 4K number.

## Builder decisions (Dec 20 2026)
- Main brand spelling: WizzTV. Brand variants: Wizz TV, wizztv, wizztv4k, wizz tv iptv (schema alternateName, one FAQ, About sentence only).
- Class prefix: wz-. Theme dark graphite, lime. Hero: Pexels 13348768 (home cinema wall, graded), text left and low.
- Creative signature (final): (1) CSS scroll-driven focus pull on the AV-rack image (soft to sharp, sharp static fallback, off under reduced motion, never the LCP image); (2) React ViewTransition on the 4K settings card (card content cross-fades when device/connection changes).
- Signature element: 4K settings card on home (teaser) and /setup/ (full), WhatsApp prefilled.
- Guides built: Firestick, Android TV, Samsung, LG, Apple TV, Windows PC (6, each with its own 4K settings block).

## Dec 21 2026 changes (owner's request, one site only)
- Hero: Pexels 15168672 replaces 13348768 on the home page. A dim living room with a flat TV glowing orange, a framed antelope print above it. Desktop crop is padded on the left with the page colour so the TV sits to the right of the copy; the phone has its own 3:2 crop. Files public/img/glowroom-*.avif|webp, source assets/source/dimroom.jpg. Old hero files and cinema.jpg deleted. The AV-rack crop (rack-*.webp) stays as the small focus-pull image. Honest limit: Pexels has almost no photo of a big lit 4K TV with a sharp picture and no streaming-service logo; this was the best lit-screen photo found after checking about 80 candidates (many blank screens, or Netflix menus, or a projector). Swap it if a better one turns up.
- Guides 6 to 10 became 10: MAG box (4K models), Nvidia Shield TV, Google TV Streamer and Chromecast with Google TV (4K), iPhone and iPad. Why: MAG is the portal-based box many IPTV viewers own and no other guide covers a portal login; the Shield is the most capable Android box for 4K and has settings (AI upscaling, Dolby Vision) the generic Android TV guide cannot cover; the Streamer and Chromecast 4K are the common small Google boxes, with HDR and storage limits of their own; iPhone and iPad are the most asked-for phones, and the useful 4K route there is AirPlay to a TV. Not chosen: Roku and game consoles (no usable player), Mac (covered by the Windows PC VLC steps).
- Each new guide has updated 2026-12-21, a focus keyword in keyword-map.md, a title and meta scored in snippets.md, a BreadcrumbList (guide template), at least 3 contextual inbound links (internal-links.md), and its own entry in the 4K settings card.
- Guide pages now show their own updated date and dateModified (g.updated) instead of site.updated; the same for content pages (meta updated) and blog posts. Android TV, Firestick, Apple TV and Windows PC guides, /devices/, /setup/ and /faq/ got new contextual links and a bumped updated date. The setup hub uses two columns for ten cards.
- Blog posts: each got only the points that competitors cover and we did not (real resolution and bitrate check in VLC, second-screen test, sharpness, Netflix 15/5 Mbps benchmark, HDMI switch boxes, Match Dynamic Range at 24 to 30 frames, enhanced mode fallback). Details and URLs in competitor-gap.md. All three updated 2026-12-21.

## Dec 21 2026 focus keyword fix
- Focus keywords unchanged. Each indexable page now has the keyword in title, H1, first 100 words, meta, one H2, the closing paragraph, 4-5 exact uses in total, and 2+ contextual inbound anchors with the keyword or a variant (setup hub and devices table now link each guide as "<Device> IPTV setup").
- Home hero alt now names the 4K IPTV subscription; each guide has its own settings H2 and closing text (settingsH2, closing fields in guides.js).
- Titles rewritten (DNA pattern "WizzTV: keyword, spec hook"): features, free-trial, android-tv guide, iphone-ipad guide; metas: pricing (dropped $63/$88.20/$124.20, not in body), features, reseller; support H1 and lead rewritten. Old text kept as runner-up in snippets.md. Before/after in BEFORE-AFTER.md.
- `updated` set to 2026-12-21 only on pages whose content changed.
