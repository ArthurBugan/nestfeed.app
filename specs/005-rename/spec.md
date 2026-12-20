# 005 — Choosing a new product name (replacing "NestFeed")

**Status:** Draft. Waiting for the owner's decision (see [Decision](#decision)) ·
**Created:** 2026-12-19 · **Branch:** none (no code changes until the name is approved)

## Goal

Decide whether to rename NestFeed and, if so, which name to use. The decision
should rest on evidence: language checks in EN, PT-BR and ES, the competitive
landscape, domain availability and trademark risk. This spec covers only the
**choice of name** and the migration plan. Implementing the rename will be a
separate spec (006), written after the decision.

## Why rename (research summary)

| Reason | Weight | Source |
|---|---|---|
| **FeedNest** (feednest.com) already exists. It is a reader for RSS, YouTube channels, podcasts and Google News, with web, iOS and Android apps. Same words, swapped, in the same category. It hurts distinctiveness, SEO and recognition. | **High** | research/02 §1 |
| "Nest" is a Google trademark (Google Nest). Google often opposes "NEST" marks (e.g. IDEALNEST, TTAB 91305835). The real risk is low to moderate for software unrelated to the home, but the Chrome Web Store rejects names "confusingly similar" to Google marks. | Medium | research/02 §1–2 |
| "Groupify" (the old name) is crowded: Shopify, Salesforce, Canvas apps and others. Going back to it is not an option. | — | research/02 §1 |
| The brand is young (renamed 2026-12). Renaming now costs less than it ever will again. | Timing | — |

No exact "NestFeed" was found. A rename is **justified but not urgent**.
Keeping the name is still an option (see Option 0 below).

## Hard constraints for the new name

1. Must not contain **YouTube, Tube, YT** or variants. YouTube's Branding
   Guidelines forbid "any abbreviation, acronym, or variant" in the app name.
   For stores, use the form `<Name> – organizer for YouTube™`. (research/02 §2)
2. Avoid **Nest**, **Group/-ify**, and roots that are overused in the category:
   Feed, Sub, Folder, Reader, Hub, Flow, Stream, Shelf, Stack, Curate, Un-<verb>. (research/02 §4)
3. **The audience is international: English comes first** (owner, 2026-12-19).
   The name must be easy to say, spell and remember for English speakers. PT-BR
   and ES are now a filter (no bad meanings), no longer a goal. Names chosen for
   their PT/ES meaning (Ramo, Trama, Pauta, Gaveta) lose weight. Rejected for
   bad meanings in PT: Cubby, Folia, Pila, Cove, Kura, Lull. (research/01)
4. Short (≤ 6 letters ideally), works as a lowercase wordmark and as an app icon.
5. Not limited to YouTube forever, since the app already handles anime and websites.
6. A usable domain must be obtainable: `.app` or `.com`, with or without a get-/use- prefix or a -feed suffix.

## Process

Three research tracks ran in parallel and in sequence. The full reports are in `research/`:

| # | Track | Output |
|---|---|---|
| 01 | Name generation: 5 territories, 40 names, linguistic screening in 3 languages, top 10 with scores | `research/01-candidates-and-linguistics.md` |
| 02 | Market: current-name risk, YouTube/Chrome rules, 15 competitors, overused roots, 12 candidates | `research/02-market-and-risk.md` |
| 03 | Availability of the combined 14-name shortlist: DNS, whois/RDAP, software conflicts, trademarks, handles | `research/03-availability.md` |

The top domains were re-checked by hand on 2026-12-19. RDAP returned 404 for
`getarbo.app`, `arbofeed.app` and `ramofeed.app`, and Verisign whois returned
"No match" for `arbofeed.com`, `ramofeed.com` and `tramafeed.com`, so all six are free.
`arbo.app` is registered (2018) but on *client hold* (it does not resolve) and
expires on 2027-05-08. It may be possible to buy it or catch it with a backorder.

## Results: 14-name shortlist

| Name | Meaning / idea | Best domain obtainable | Main conflict | Verdict |
|---|---|---|---|---|
| **Arbo** | Tree (arbor / árvore / árbol) → nested groups | getarbo.app, usearbo.app, arbofeed.com/.app | Arbo fintech (class 35 only); getarbo.com is a small AI tool | 🟡 closest to green |
| **Ramo** | "Branch" and "bouquet" in PT/ES → nesting + curation | getramo.app, ramofeed.com/.app (ramo.com is for sale) | Ramo Sistemas (Brazilian SAP ERP firm since 1982) | 🟡 |
| **Trama** | "Weave / plot" | gettrama.app, tramafeed.com/.app | trama.app (no-code stories), a trademark-services firm | 🟡 |
| **Pauta** | Agenda / staff lines | pautafeed.com/.app | Chilean news brand; means "ad schedule" in ES | 🟡 |
| Tomo | Volume (book) | tomofeed.app | Many AI apps, pending class 9/42 marks | 🟡 |
| Gaveta | Drawer | getgaveta.com | Gaveta App (Brazilian finance app, 2026) | 🟡 Brazil risk |
| Strata | Layers | stratafeed.app | Very crowded name | 🟡 weak |
| Bento | Box with compartments | bentofeed.app | Bento.me (link collections), BentoBox | 🔴 |
| Arbor | Tree | arborfeed.app | Arbor Nota (bookmarks workspace), ARBOR class 9/42 mark | 🔴 |
| Trove | Treasure / collection | trovefeed.app | TROVE class 9/42 filing for "organizing digital content" | 🔴 |
| Ordo | Order | ordofeed.app | Ordo: an extension that organizes YouTube content (direct) | 🔴 |
| Folio | Collection / portfolio | — | Folio read-later app; FOLIO class 9/42 mark | 🔴 |
| Rumo | Direction | userumo.app | Rumo S.A. (large Brazilian company); RUMO class 9/42 | 🔴 |
| Calmfeed | Calm feed | calmfeed.io | CalmFeed iOS app, a calm RSS reader for YouTube (direct) | 🔴 |

No candidate is 🟢: every bare `.com`/`.app` is taken. Every option needs a
modifier in the domain (common practice: getX, useX, X.app via purchase).

## Re-check with English first (2026-12-19)

Short English words from the long list that had never been checked for
availability (DNS + RDAP/Verisign, `.com`, `.app`, `get-`, `use-`, `-app.com`):

| Name | Free domains |
|---|---|
| Grove, Sift, Tidy, Cairn, Curio, Haven, Hush, Mosaic | none, including get-/use- variants |
| Lineup, Trellis | none (only domains registered but inactive) |
| Shelfwise | getshelfwise.app, useshelfwise.app |
| Moss | usemoss.app |
| Arbo | getarbo.app, usearbo.app (arbo.app inactive, expires 2027-05) |

Conclusion: short real English words are **practically all taken**,
even with modifiers. For an English-first brand, the realistic paths are:
**Arbo** (reads as "arbor" to English speakers), an **English compound**
(e.g. Shelfwise), or a **coined name** checked for domains up front
(a new research round).

## Names following the successful competitors' patterns (2026-12-19)

Patterns that worked in the category, rebuilt without Tube/YT/Nest. Domains
checked (DNS + RDAP/Verisign). Existence checked by web search (no software
with the exact name found for ChannelPocket, NeatWatch, Channelwise, ReelShelf).

| Pattern (reference) | Candidate | Free domains | Note |
|---|---|---|---|
| Object + medium (PocketTube, Raindrop) | **ChannelPocket** | **channelpocket.com, channelpocket.app** | Echoes PocketTube (the biggest competitor) and Mozilla's Pocket (shut down in 2025) |
| | ReelShelf | getreelshelf.com/.app | "Shelf" is overused |
| | ChannelKit | getchannelkit.com/.app | |
| | WatchPocket | getwatchpocket.com/.app | |
| Descriptive compound (Readwise, YTidy) | **NeatWatch** | **neatwatch.app**, getneatwatch.com | "Watch" can suggest a smartwatch |
| | TidyWatch | tidywatch.app, gettidywatch.com | Close to YTidy |
| | Channelwise | getchannelwise.com/.app | |
| Suffix (Feedly) | Channelly, Viewly | getchannelly.com/.app, getviewly.com/.app | Weak, -ly is overused |
| Single metaphor (Unhook, Pocket) | Roost, Perch, Burrow, Lantern, Unscroll | none | All taken |
| Invented (Inoreader, Are.na) | Vidra, Kanalo, Reelio | get-*.app only | |

Newly found competitor: **Channel Keeper for YouTube** (iOS), which organizes
YouTube channels into collections.

## .com domains: availability and price (checked 2026-12-19)

Verisign whois + DNS + the marketplace page. Prices come from the listing page
on the day checked and may change.

| Domain | Status | Price |
|---|---|---|
| **channelpocket.com** | **Free to register** | ~US$10–15/year |
| **arbofeed.com, usearbo.com** | Free to register | ~US$10–15/year |
| **getneatwatch.com, getchannelwise.com** | Free to register | ~US$10–15/year |
| tidywatch.com | For sale (Afternic) | US$3,995 (buy now) |
| shelfwise.com | For sale (Afternic) | US$14,999 (buy now) |
| ramo.com | For sale (Epik, by inquiry) | Not listed (4-letter premium) |
| trama.com | Parked on Above.com, likely for sale | Not listed |
| arbo.com | In use since 1996 (Gandi) | — |
| neatwatch.com | Registered in 2023 (Cloudflare), no site | — (could try contacting the owner) |
| getarbo.com | In use: "arbo, AI sitemap generator" (Arbo conflict) | — |
| channelwise.com, channelkit.com, reelshelf.com, watchpocket.com, pauta.com | In use / registered | — |

## Round 3: compounds with the exact .com free (2026-12-19)

~95 compounds generated (object/place + channel/watch/reel/view). Kept only
those where Verisign whois shows `.com` **free** to register; `.app` checked
via RDAP. All the ones below have **.com and .app free**:

calmchannels, channelbasket, channelbinder, channelburrow, channelcabin,
channelcupboard, channeldrawer, channelmeadow, channelorchard, channelpantry,
channelperch, channelpouch, channelroost, channelsatchel, cosywatch,
neatchannels, reeldrawer, showdrawer, sortedwatch, tidychannels,
viewdrawer, viewmeadow, watchburrow, watchmeadow, watchorchard, watchpantry,
watchperch, watchsatchel.

Web search for an existing product (none found with the exact name): ChannelRoost,
WatchPerch, ChannelDrawer, ChannelOrchard, TidyChannels, CalmChannels.
Risks: "Calm" belongs to Calm.com (the meditation app) and to Calm Radio
("700 channels"), so avoid CalmChannels. The "Channel" prefix is already used
by competitors (Channel Keeper for YouTube, Channelview), so it is not distinctive.

## Options for the decision

- **Option 0 — Keep "NestFeed".** Zero migration cost. Accept the FeedNest
  confusion and the low risk from "Nest". Reasonable if the priority is AdSense
  approval and growth in the short term.
- **Option A — Arbo (recommended).** The cleanest in software and media. Short
  (4 letters), the same in all 3 languages, and the tree metaphor matches the
  product's main feature (nested groups). Domain: `getarbo.app` now, and try to
  buy `arbo.app` (on hold, expires 2027-05). Store name: `Arbo – organizer for YouTube™`.
- **Option B — Ramo.** Says it most clearly for the PT/ES audience (branch +
  bouquet = organize + curate). `ramo.com` is listed for sale, so a premium
  domain is possible. Risk: Ramo Sistemas in Brazil (ERP, a different class).
  Needs an INPI search.
- **Option C — Trama.** Good meaning, `tramafeed.com` free. Small same-name apps
  exist outside video/RSS.

### Recommendation

**Arbo**, with **Ramo** as the alternative. Do the rename **only after the
AdSense decision**. Changing the domain during review restarts the site's
history and indexing. Alternatively, rename *before* resubmitting, then wait
for the new domain to be indexed.

## Decision

> **Pending.** Owner: choose Option 0, A, B or C (or another name), then
> complete the legal checklist below before buying anything.

## Legal checklist before deciding (manual, owner)

Agent 03's trademark search relied on search summaries (Justia, Markinton),
not official databases. Before deciding:

- [ ] INPI (busca.inpi.gov.br): exact name, classes 9 and 42.
- [ ] USPTO (tmsearch.uspto.gov) and EUIPO eSearch: classes 9 and 42.
- [ ] Chrome Web Store, Firefox Add-ons, Google Play and App Store: exact-name search.
- [ ] Instagram and X handles (they could not be checked automatically).
- [ ] Ideally, file the trademark at INPI (classes 9/42) before announcing.

## Rename scope (input for spec 006)

Inventory taken 2026-12-19 (occurrences of "nestfeed", case-insensitive):

| Repository | Files | Occurrences |
|---|---|---|
| groupify.dev (web) | 52 | 371 (114 are `nestfeed.app` URLs, 14 are `admin@nestfeed.app`) |
| groupifyapp (mobile) | 31 | 343 |
| groupify.extension | 12 | 53 |
| api.groupify | 6 | 14 |

External services that carry the name or domain:
- Domain and subdomains: `nestfeed.app`, `api.`, `signoz.`, `directus.`, and email `admin@`.
- Google OAuth consent screen (app name + authorized domains).
  **A name change may trigger a new verification.**
- AdSense (site), Search Console (new property + Change of Address tool),
  `ads.txt`.
- Chrome Web Store, Firefox Add-ons, Google Play, App Store: name, screenshots,
  privacy-policy URL.
- Payments/billing (checkout name, invoices), Discord, GitHub repositories
  (`nestfeed.*`).

## Migration plan (high level, if a new name is approved)

1. Buy the domain(s), set up DNS/TLS and email on the new domain.
2. Spec 006: rename the brand in code (the `lib/seo.ts` constants
   `SITE_URL`/`SITE_NAME`, translations, posts, OG images through
   `bun run og`, logo). Keep internal keys (localStorage, theme class) as they
   are, following the precedent in spec 004.
3. 301 redirects from **every** `nestfeed.app` URL to the same path on the new
   domain. Never park the old domain: that is what happened to groupify.dev.
4. Search Console: add the new property and use *Change of Address*. Submit the sitemap.
5. OAuth consent screen, stores, AdSense and payments, in that order.
6. Announce it in-app, on the blog (a "we renamed" post) and on Discord.
   Keep `nestfeed.app` registered for at least 2 years.

## Acceptance criteria (for this spec)

- [ ] The owner records the chosen option in [Decision](#decision).
- [ ] Legal checklist done for the chosen name.
- [ ] Main domain bought.
- [ ] Spec 006 (implementation) opened and linked here.
