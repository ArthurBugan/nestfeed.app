# Naming study C: availability and conflict check (2026-12-19)

Product: a YouTube subscription organizer (nested groups, latest videos, shareable collections). Web app, browser extension, Android/iOS apps. Brazilian developer, open source, UI in EN/PT/ES. Nice classes 9/42. It replaces "NestFeed". A competitor named "FeedNest" exists.

## Method and caveats
- **Domains:** I ran `dig +short NS <domain> @1.1.1.1` for every candidate. Every empty result for .com was then checked with `whois -h whois.verisign-grs.com "domain X"`. .app results were checked with Google Registry RDAP (`curl https://pubapi.registry.google/rdap/domain/X`: 404 means unregistered, 200 means registered). .io was checked with `whois -h whois.nic.io`. Raw dig output is in `/private/tmp/claude-501/s/690129497208/scratchpad/dns.txt`.
  - "Free" means whois or RDAP confirmed the domain is unregistered.
  - "Likely free" means NS records only, with no whois or RDAP check.
  - Afternic, Efty, Above.com or "Spaceship for sale" name servers mean the domain is parked or for sale on a marketplace.
- **Trademarks:** I did not query USPTO TSDR, EUIPO eSearch or INPI busca directly (they are JS apps or need an API key). I used **web-search summaries of Justia, Markinton and TrademarkDir**. Treat all status data as indicative only. I found no INPI or EUIPO records through search, which is **not** evidence that none exist. Before committing, run a real search on busca.inpi.gov.br (classes 9/42) and EUIPO eSearch.
- **Handles:**
  - GitHub was checked with `curl -o /dev/null -w '%{http_code}' https://github.com/<name>` plus `api.github.com/users/<name>`.
  - Instagram and X return HTTP 200 for any path behind a login wall, so their status is **unknown**. Every candidate except Calmfeed is a common dictionary word, so assume the bare IG and X handles are taken.
- **How I applied the Red rule:** Almost every common word has some live class 9/42 mark. I mark **Red** only when the mark or product is in the same or an adjacent space (content organization, discovery, reading, bookmarks, media, link collections) or when no usable domain exists. A live 9/42 mark for unrelated goods counts toward **Yellow**.

## GitHub (all bare handles)
Command output (`github=<code> api: <type> <public_repos> <name>`):
```
bento github=200 api: User 1
arbor github=200 api: Organization 56 Arbor Networks
ramo github=200 api: User 70 Ramachandran Rajagopal
trove github=200 api: User 1
ordo github=200 api: Organization 0
folio github=200 api: User 0
tomo github=200 api: User 2
pauta github=200 api: User 0
trama github=200 api: User 4 Federico Tramarin
arbo github=200 api: User 1 Bram Mariën
rumo github=200 api: User 4
gaveta github=200 api: User 0 Gaveta
strata github=200 api: Organization 5 Strata
calmfeed github=404
```
Fallback org names that are free (404): arbofeed, ramofeed, pautafeed, tramafeed, bentofeed, arborfeed, gavetafeed, tomofeed, arbo-app, ramo-app. pauta-app and trama-app are taken.

---

## 1. Bento — RED
**Domains**
- bento.com: taken (Cloudflare NS).
- bento.app: taken (GoDaddy NS). It 301-redirects to bento.ky, a Cayman Islands delivery marketplace with iOS, Android and web apps (https://bento.ky/).
- bento.io: taken.
- getbento.com: taken (AWS). This is BentoBox, the restaurant platform.
- bentoapp.com and usebento.app: taken.
- bentofeed.app: likely free (no NS). bentofeed.com: taken (kasserver NS).

**Software conflicts**
- Bento.me was a Sequoia-backed link-in-bio "collections" tool for creators, acquired by Linktree and shut down in Feb 2026. This is the adjacent space (curated link collections). Sources: https://techcrunch.com/2023/02/15/sequoia-backed-bento-wants-be-more-than-a-link-in-bio-tool-for-creators , https://brandid.app/it/reviews/bento/
- BentoBox (getbento.com) and Bento delivery (bento.app).
- "Bento grid" is a very common UI design term, which hurts search findability.

**Trademarks (search summaries)**
- BENTO Reg. 6654688 (Hypatia Group, class 9, registered 2022): https://markinton.com/trademark/bento-90121267
- Pending class 9/42 marks: Trilitech (99371822, crypto wallet) and Cachengo (98465811).
- Bento App, Inc. pending downloadable software mark: https://trademarks.justia.com/owners/bento-app-inc-4404014

**Verdict:** Very crowded. Live class 9 marks, a well-known adjacent product, and only bentofeed.app is available.

## 2. Arbor — RED
**Domains**
- arbor.com (GoDaddy), arbor.app (atom.com, returns a 404 page) and arbor.io (AWS): all taken.
- getarbor.com, arborapp.com and usearbor.app: taken.
- arbor.video: taken.
- arborfeed.app: likely free. arborfeed.com: taken.

**Software conflicts**
- Arbor Nota is a browser workspace for organizing and sharing web resources, positioned as an alternative to bookmarks. This is a direct adjacent conflict: https://www.g2.com/sellers/arbor-nota
- ArborNotes is an iPad notes-organizing app: https://apps.apple.com/ca/app/arbornotes/id6746522017
- Arbor Networks (NETSCOUT) and the GitHub org "arbor" (56 repos).

**Trademarks**
- ARBOR, Arbor Networks, classes 9 and 42, live, registered 2024: https://trademarks.justia.com/903/15/arbor-90315337.html
- ARBOR 99896308, workflow and content software, active: https://trademarks.justia.com/998/96/arbor-99896308.html

## 3. Ramo — YELLOW
**Domains**
- ramo.com: listed for sale (page title "ramo.com is FOR SALE"; price not visible).
- ramo.app (Google Cloud DNS) and ramo.io: taken.
- getramo.com: taken (registered 2025-10-12 at Dynadot, per whois).
- ramoapp.com and useramo.app: taken.
- **getramo.app: free** (RDAP 404).
- **ramofeed.com: free** (whois "No match").
- **ramofeed.app: free** (RDAP 404).
- ramo.video and ramo.tv: likely free (no NS).

**Software conflicts**
- **Ramo Sistemas** is a Brazilian SAP Business One ERP partner, founded 1982, with about 900 clients in Brazil, Peru, Ecuador and the US. It is software in Brazil, but enterprise ERP, a very different audience. Sources: https://portalerp.com/br/empresa/ramo , https://pt.slideshare.net/RamoSistemas2016
- I found no consumer app or browser extension named Ramo.
- Meaning: "branch" in PT and ES, which fits the nested-groups idea.

**Trademarks**
- The only US hit is RAMO 97913385, class 25 clothing: https://trademarks.justia.com/979/13/uppercase-word-97913385.html
- I found no class 9/42 mark in search. Ramo Sistemas probably holds BR marks; this is unverified and should be checked on INPI.

**Handles:** GitHub "ramo" is taken (personal account, 70 repos). ramofeed and ramo-app are free.

## 4. Trove — RED
**Domains**
- trove.com, trove.app, trove.io and troveapp.com: all taken (AWS).
- gettrove.com: on Afternic (for sale).
- usetrove.app and trove.video: taken.
- trovefeed.app: free (RDAP 404).

**Software conflicts**
- **Trove** is a bookmark manager with Chrome and Firefox extensions. AlternativeTo lists it as discontinued. Sources: https://chrome.google.com/webstore/detail/trove-bookmarks/ncdpfaefabdipmdhaadggjfammeaooeb , https://alternativeto.net/software/trove-app/
- Trove is also the National Library of Australia's search portal.

**Trademarks**
- **TROVE 99847038, Retriever Labs, classes 9 and 42**, filed 2026-05-26 and pending. It covers "downloadable software for organizing and searching digital content" plus AI content organization. This is a direct conflict: https://markinton.com/trademark/trove-99847038
- Several other live class 9 registrations: 4795723, 6348887 and 6376150.

## 5. Ordo — RED
**Domains**
- ordo.com and ordo.io: taken (Cloudflare).
- ordo.app: on Afternic (for sale).
- getordo.com, ordoapp.com, useordo.app and getordo.app: taken.
- ordofeed.com: free (whois). ordofeed.app: free (RDAP).

**Software conflicts — direct**
- **Ordo** is an iOS and Android app, plus the Chrome extension "Ordo Saves". It saves Instagram, TikTok, **YouTube** content and links, and AI-organizes them into folders and tags. Sources: https://www.producthunt.com/products/ordo , https://chromewebstore.google.com/detail/cmfppgcgooaojnollppbjmbbpafmfach , https://www.scriptbyai.com/organize-reels-shorts-ordo/
- Ordo: Simple Calendar & Todo: https://spark.mwm.ai/us/apps/simple-calendar-todo-ordo/1672805178

**Trademarks:** I did not search, because the direct product conflict already makes it Red.

## 6. Folio — RED
**Domains**
- folio.com, folio.io (atom.com, likely for sale) and getfolio.com: taken.
- folio.app: taken. It is Folio, a Norwegian business bank.
- folioapp.com, usefolio.app and folio.video: taken.
- foliofeed.com: on Afternic. foliofeed.app: taken (Cloudflare NS).

**Software conflicts**
- **Folio**, a read-later app reviewed by MacStories: https://www.macstories.net/reviews/folio-a-promising-read-later-app-with-a-strong-foundation/
- Folio: Book & Reading Tracker: https://apps.apple.com/app/id6764345729
- Folio macOS reader.

**Trademarks:** FOLIO 98652990, classes 9 and 42, live, registered Oct 2025: https://markinton.com/trademark/folio-98652990. Folio Corp also holds about 10 class 9 marks.

**Verdict:** Direct reading-app conflict, and no usable domain.

## 7. Tomo — YELLOW
**Domains**
- tomo.com: taken. It is Tomo Mortgage (page title "Tomo Mortgage: Home buying made happy").
- tomo.app (Google DNS) and tomo.io: taken.
- gettomo.com: taken (registered 2025-06-22 at Namecheap). gettomo.app: taken (RDAP 200).
- tomoapp.com: on Afternic.
- usetomo.app and tomofeed.com: taken.
- **tomofeed.app: free** (RDAP 404).
- tomo.tv: likely free.

**Software conflicts**
- Tomo is a US AI-coaching startup ($5M seed, Bain Capital Ventures): https://www.citybiz.co/?p=866836
- Tomo: Your Personal AI: https://apps.apple.com/us/app/id6757726935
- Tomo Focus Timer, and TomoTomo, an ebook reader: https://mwm.ai/apps/tomotomo/6778601579
- Tomo Mortgage is the .com owner.
- Meaning: "volume / tome" in PT and ES.

**Trademarks**
- Mapo Labs 99639548, classes 9/38/42 AI software, pending: https://trademarkdir.com/trademark/tomo-99639548
- 98805728, crypto, classes 9 and others, active.
- 99062017 was a "chrome browser extension, AI content summarizing" mark. It got an abandonment notice in Jan 2026, so watch it: https://markinton.com/trademark/tomo-99062017
- 5595918, class 42 HR software, registered.

**Verdict:** Crowded but not in the same niche. Only the "tomofeed" modifier is available.

## 8. Pauta — YELLOW
**Domains**
- pauta.com: taken (registered 2021-09-09 at Pararescuedomains). It returned no content, so it is probably parked.
- pauta.app, pauta.io and getpauta.com: taken (Cloudflare).
- pautaapp.com, usepauta.app and getpauta.app: taken.
- **pautafeed.com: free** (whois).
- **pautafeed.app: free** (RDAP).
- pauta.video and pauta.tv: likely free (no NS).

**Software conflicts**
- **Pauta (Chile)** is a news and radio media brand (Pauta FM) with an iOS app. It is media in a Spanish-speaking market: https://apps.apple.com/np/app/pauta/id1361492328
- Pauta Pro is Brazilian legal software (WhatsApp intake): https://www.capterra.com/p/10047676/Pauta-Pro/
- Pauta.Me is Brazilian agency-management SaaS: https://www.pauta.me/wp-content/uploads/Pauta.Me-Gestão-Inteligente.pdf
- Pauta EAD and SisPauta.
- Meaning: in PT, "agenda / editorial schedule" ("pauta do dia"). In ES, "guideline" or "ad schedule" ("pauta publicitaria"). The ES advertising meaning is unhelpful.

**Trademarks:** I found no US marks in search: https://trademark.justia.com (no PAUTA hits returned). BR and Chile marks are likely and unverified.

## 9. Trama — YELLOW
**Domains**
- trama.com: parked on Above.com (bare "trama.com" title).
- trama.app: taken. It is "Trama — Create interactive stories and adventures without code".
- trama.io: on Afternic.
- gettrama.com: taken (registered 2025-10-11 at Dynadot).
- tramaapp.com and usetrama.app (dns-parking): taken.
- **gettrama.app: free** (RDAP 404).
- **tramafeed.com: free** (whois).
- **tramafeed.app: free** (RDAP).

**Software conflicts**
- Trama, a no-code interactive-story builder (trama.app).
- Trama, a macOS automation app.
- Trama: Thread Puzzle, an iOS game: https://apps.apple.com/app/id6819792172
- **Trama (tramatm.com)**, a trademark-registration and brand-protection platform. It is awkward to have a trademark platform share your name: https://www.tramatm.com/es/services/trademark-registration/united-states
- Trama Play, an Italian e-book app.
- Meaning: "weave / plot" in PT, ES and IT.

**Trademarks:** The only US hit is TRAMA 75742840, class 41, a Brazilian applicant, dead since 2003: https://markinton.com/trademark/trama-75742840

## 10. Arbo — YELLOW (best "bare word" option)
**Domains**
- arbo.com: taken (Gandi; returned no content).
- arbo.app: taken (RDAP: registered 2018-05-08; returns no content).
- arbo.io: taken (whois: 2016, GoDaddy).
- getarbo.com: taken. It is "Arbo, AI sitemap generator for SEO site architecture".
- arboapp.com: taken (2015).
- **getarbo.app: free** (RDAP 404).
- **usearbo.app: free** (RDAP 404).
- **arbofeed.com: free** (whois).
- **arbofeed.app: free** (RDAP).
- arbo.video: likely free.

**Software conflicts**
- Arbo, an Atlanta fintech for startup accounting and tax (Techstars, $120K seed): https://www.cbinsights.com/company/arbo
- Arbo, an AI sitemap generator (getarbo.com).
- ARBO Health, a Chrome extension for Instagram and Messenger messages: https://chromewebstore.google.com/detail/arbo-health-extension/bmgglagjcjfhenokejdcgfhahnpcdpaj
- Arbo3, an IoT ozone device app: https://play.google.com/store/apps/details?id=com.arbo3
- ArboStar, tree-care software.
- None of these is in video, RSS or bookmarks.
- Meaning: "tree" in Esperanto. It reads as tree-like in PT and ES (árvore / árbol).

**Trademarks:** ARBO Reg. 6440693 is **class 35** (accounting and tax services), not 9/42: https://trademarks.justia.com/903/18/arbo-90318776.html. I found no class 9/42 mark in search.

**Handles:** GitHub "arbo" is taken (personal account, 1 repo). arbofeed and arbo-app are free.

## 11. Rumo — RED
**Domains**
- rumo.com: taken (ename, China).
- rumo.app: taken. It is "Rumo: Personal CRM for Facebook, Instagram, WhatsApp…".
- rumo.io: on Efty (for sale).
- getrumo.com and getrumo.app: taken.
- rumoapp.com: taken (registered 2025-08-24 at GoDaddy).
- **userumo.app: free** (RDAP 404).
- **rumofeed.com: free** (whois).
- **rumofeed.app: free** (RDAP).

**Conflicts**
- **Rumo S.A.**, the Cosan group's railway and logistics company, listed on B3 (RAIL3) and very large in Brazil: https://ri.rumolog.com/en/about-rumo/corporate-profile
- Rumo personal CRM (rumo.app).

**Trademarks**
- **RUMO 79270625, MEDIAGENIX/Spideo, classes 9/38/42, registered 2022** (Reg. 6674379). It covers software for "creative content search, content recommendation or content discovery", which is directly in the media-discovery space: https://markinton.com/trademark/rumo-79270625 , https://trademarks.justia.com/owners/spideo-4252601
- INPI program registry lists "RUMO INFORMATICA LTDA": https://revistas.inpi.gov.br/pdf/Programa_de_computador2822.pdf

## 12. Gaveta — YELLOW (leaning Red for Brazil)
**Domains**
- gaveta.com: parked on Above.com.
- gaveta.app: taken. RDAP shows it was registered 2026-04-05, and it is now "Gaveta App — Orçamento Pessoal para Brasileiros", a Brazilian personal-budget app in beta.
- gaveta.io and usegaveta.app: taken.
- gavetaapp.com: taken (UOL Brazil NS).
- **getgaveta.com: free** (whois "No match").
- **gavetafeed.com: free** (whois).
- **gavetafeed.app: free** (RDAP 404).
- gaveta.video and gaveta.tv: likely free.

**Software conflicts**
- A **Brazilian consumer app named Gaveta** launched in 2026 (personal finance, in beta): https://gaveta.app/
- The category differs, but it targets the same country and the same consumer app stores.
- Meaning: "drawer" in PT and ES. The PT pronunciation is unclear for EN speakers.

**Trademarks:** I found no US marks in search. INPI was not verified, and the Gaveta App may have filed.

## 13. Strata — YELLOW (weak)
**Domains**
- strata.com: taken (1and1).
- **strata.app: for sale** (page title "strata.app for sale | Spaceship.com"; price unknown, likely premium).
- strata.io, getstrata.com, strataapp.com, usestrata.app, strata.video and stratafeed.com: taken.
- **stratafeed.app: free** (RDAP 404).

**Software conflicts:** A very crowded word.
- Strata Decision (healthcare finance).
- Strata property-management apps (MRI Strata Mobile, Strata Title).
- Strata CRM, Strata Intel and Strata Platforms.
- Source: https://www.capterra.com/p/164890/Strata/
- None is in media.

**Trademarks**
- STRATA Reg. 5381684, class 42 SaaS for illustrators, registered: https://trademark.justia.com/871/63/strata-87163931.html
- STRATA TM 99758786, ML software, pending: https://trademarks.justia.com/997/58/strata-99758786.html

**Verdict:** Unrelated goods, but very crowded and hard to search for.

## 14. Calmfeed — RED
**Domains**
- calmfeed.com: taken (registered 2023-04-09 at Namecheap). It is "The anti-doomscrolling site".
- calmfeed.app: taken. RDAP shows it was **registered 2026-11-24** via Cloudflare, so it is very recent.
- calmfeed.io: free (`whois.nic.io`: "Domain not found").
- getcalmfeed.com and calmfeedapp.com: free (whois).
- usecalmfeed.app: free (RDAP).

**Software conflicts — direct**
- **CalmFeed** is an iOS RSS reader that follows **YouTube, Vimeo and PeerTube channels via feeds**, with no algorithm and data kept on device (developer Tristan A. Audet, v1.1.5, July 2026): https://apps.apple.com/fr/app/calmfeed/id6759526554 , https://chrome-stats.com/d/id6759526554
- The anti-doomscrolling site holds calmfeed.com.

**Handles:** GitHub "calmfeed" is free (404). That does not change the verdict.

---

## Summary table

| Name | Best domain actually obtainable | Key conflict | Verdict |
|---|---|---|---|
| Bento | bentofeed.app | Bento.me (Linktree link collections), BentoBox, bento.app delivery; live class 9 marks | **Red** |
| Arbor | arborfeed.app | Arbor Nota (browser bookmarks workspace); Arbor Networks 9/42 live | **Red** |
| Ramo | **getramo.app, ramofeed.com, ramofeed.app** (ramo.com for sale) | Ramo Sistemas (BR SAP ERP since 1982), different audience; no 9/42 US mark found | **Yellow** |
| Trove | trovefeed.app | Retriever Labs TROVE 9/42 pending for "organizing digital content"; Trove bookmarks extension | **Red** |
| Ordo | ordofeed.com/.app | Ordo app + Chrome extension saves and organizes YouTube content | **Red** |
| Folio | none good | Folio read-later app; FOLIO 9/42 live; folio.app is a bank | **Red** |
| Tomo | tomofeed.app | Many AI apps; pending 9/42 marks; tomo.com is a mortgage company | **Yellow** |
| Pauta | **pautafeed.com, pautafeed.app** | Pauta (Chilean news/radio media); several BR SaaS; "ad schedule" meaning in ES | **Yellow** |
| Trama | **gettrama.app, tramafeed.com/.app** | trama.app no-code stories; Trama trademark platform; puzzle game | **Yellow** |
| Arbo | **getarbo.app, usearbo.app, arbofeed.com, arbofeed.app** | Arbo fintech (class 35 only), getarbo.com SEO tool; nothing in media | **Yellow** (closest to Green) |
| Rumo | userumo.app, rumofeed.com/.app | Rumo S.A. (huge BR company); RUMO 9/38/42 registered for content discovery software | **Red** |
| Gaveta | getgaveta.com, gavetafeed.com/.app | Gaveta App, a Brazilian consumer finance app launched 2026 | **Yellow** (BR risk) |
| Strata | stratafeed.app (strata.app for sale, premium) | Very crowded; STRATA class 42 live (unrelated) | **Yellow** (weak) |
| Calmfeed | calmfeed.io, getcalmfeed.com | CalmFeed iOS app, a calm RSS reader for YouTube channels (direct) | **Red** |

No candidate is fully **Green**. Every bare .com and .app is taken. The only clean domain paths use a modifier (get-/use-/-feed).

## Best 3–4 options
1. **Arbo**: cleanest in software and media. The only US mark found is class 35. getarbo.app, usearbo.app, arbofeed.com and arbofeed.app are all confirmed free. It has a tree metaphor that fits nested groups and works across EN/PT/ES. The main downside is getarbo.com, a small AI-SEO tool.
2. **Ramo**: "branch" in PT and ES matches nested groups. ramofeed.com, ramofeed.app and getramo.app are free, and ramo.com is listed for sale. The risk is Ramo Sistemas (Brazilian ERP), so check INPI classes 9/42 first.
3. **Trama**: "weave" fits collections. gettrama.app and tramafeed.com/.app are free. There are several small same-name apps but none in video or RSS, and there is a minor awkwardness with the Trama trademark-services firm.
4. **Pauta** (PT-first option): pautafeed.com and pautafeed.app are free, and no US mark was found. The risks are the Chilean news brand Pauta and the ES "ad schedule" connotation.

Before choosing, run these checks:
- INPI busca (classes 9 and 42) and EUIPO eSearch for the finalists.
- A quick store search on Chrome Web Store, Google Play and the App Store for each exact name.
- Manual IG and X handle checks.
