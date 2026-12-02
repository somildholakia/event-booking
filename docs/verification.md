# Night/Shift completion record

## Ten added capabilities

1. Sort by date, lowest in-stock price, or event name.
2. Hide events with no demo capacity.
3. Save and un-save events in a browser-local shortlist.
4. Filter the calendar to your shortlist.
5. Open or share a direct link to an event (clipboard with a manual-copy fallback).
6. Download an iCalendar event with the correct UTC start.
7. Expand schedule and venue-access notes.
8. Read a wallet summary of pass count, bookings, and zero charges.
9. Copy a booking reference, with a manual-copy fallback.
10. Undo a local cancellation if its tier still has capacity.

The foundation includes keyword and city/month/category filtering, filter shortcuts, per-tier capacity and quantity selection, editable simulated checkout, downloadable tickets, and browser-local wallet persistence. Fixture data, not real inventory, drives the demo.

## Ten review and refinement passes

| Pass | Observation → change | Evidence |
|---|---|---|
| 1. Visual | Baseline desktop capture made the hero art look decorative only → added a small issue sticker and a functional featured-event entry. | Actual 1440×900 Chromium capture; featured button opened Orbit Room. |
| 2. Discovery | Combined filters were hard to reproduce, and native reset was racing the render → persisted structured facets, added category shortcuts and reset from empty state, and rendered after native reset. | City/category/month narrowed to one event, survived reload, and restored six results after reset. Search strings stay in memory only. |
| 3. Browsing | The earliest event was not always the cheapest, and sold-out entries crowded discovery → added stable price/name sorts and an available-only filter. | ₹199 Lantern Night Market was first in price sort; available-only showed five events. |
| 4. Shortlist | There was no way to return to interesting events → added per-card saves, persistent shortlist and filter. | Saved one event and found it alone after browser reload. |
| 5. Share | List pages could not jump straight to a listing → added share URL, copy fallback, direct detail loading and synchronous overlay URL cleanup. | Opened a new page directly at Type on the Floor; tested share status or the fallback URL; immediate reload after checkout close did not reopen the old dialog. |
| 6. Planning | Event summaries lacked decision-making detail → added schedule/access notes and a standards-shaped calendar download marked fictional. | Expanded notes and verified the exported start is 10:30 UTC for 4:00 PM IST. |
| 7. Checkout | Booking needed clearer availability and consequences → used in-stock tier limits, a live price, edit-before-confirm path, and explicit ₹0 amount charged. | Confirmed Balcony max quantity 2, ₹2,998 demo total, preserved selection on edit, then downloaded a matching reference and quantity. |
| 8. Ticket management | Removing a sample booking was easy to do by mistake → added undo, wallet summary and reference copy. | Tested reload persistence, reference copy outcome, remove/restore/remove, and released local seats. |
| 9. Access and edge cases | Labels, focus and small-screen behavior needed browser evidence → used explicit accessible select names, active focus/escape management, compact 320px grid, and validation of malformed local records. | Verified focus restoration, successful phone checkout, no horizontal overflow, rejected malformed storage, and no page errors in the main flow. |
| 10. Release | Deployment needed to match what was exercised → added repeatable pinned Chromium CI, security headers, and static release verification. | Local browser suite passed. Production deployment reported READY; release check verifies anonymous HTML and asset bytes against the source. |

Application payload is under 44 KB before compression and uses no third-party runtime requests, tracking, external fonts, or payment software. There is no real checkout, shared inventory, identity, payment collection, or data delivery.

## Phone-first follow-up

- Added step-free discovery from explicit fictional venue annotations. Verified all three qualifying cards display the tag, the facet is retained in the structured filter URL, and unrelated events are excluded.
- Added grouped iCalendar export for exactly the currently shown events, including saved or accessibility-filtered results. Verified the downloaded file contained three filtered events and omitted Orbit Room; individual export and UTC conversion still pass.
- Added a browser-local, unconfirmed checkout draft. A visitor can close review or reload, open the wallet, and resume the same tier/quantity or discard it. Confirming removes the unconfirmed draft. All amounts charged are zero and there is no identity, payment data or server submission.
- Added a safe-area-aware sticky browse/wallet dock, one-column bookable listings on phones, visible touch controls, sticky in-dialog close affordances, and focus placement and restoration. Tested actual Chromium touch actions at 320px and 390px through discovery, closing, wallet open, resume, confirmation and discard; no horizontal page overflow. Re-ran the entire desktop regression.
- Captured actual Chromium renders at 1440×900 and 390×844. The production public entry point and linked assets are checked against tested source bytes.

## Bright marketplace redesign and expanded winter programme

- Replaced the previous dark space illustration and palette with a light, cobalt-and-ink ticket identity. The new hero is a genuine clickable programme derived from the first three event fixtures; each row exposes the date, city and time before opening the same detail-and-booking flow.
- Added city shortcuts ahead of the event list, six top-level interests, useful date-first listing cards, compact first-fold navigation, and a bright touch dock. Reviewed real 1440×900 and 390×844 Chromium captures; the first event is visible and tappable on the first phone screen.
- Expanded the calendar from six to fourteen original fictional events across Mumbai, Bengaluru and Pune from January to March. Every new listing includes a written description, venue and neighbourhood, concrete session timing, access notes, and working example tickets. Talks and Outdoors are new browsing options; seven events carry a scenario-based step-free annotation.
- Regression verified city shortcut selection, March result count, a new Talk detail and schedule/access notes, seven-event grouped calendar import file, keyboard agenda opening and close, 320px/390px touch booking and wallet-resume/discard, plus the full desktop suite. No ticket payments or personal data are collected.

## Twelve follow-up refinement passes (baseline `edc82dd`)

| Pass | Change or checkpoint | Verification |
|---|---|---|
| 1. Identity | Replaced dark illustration-led treatment with off-white, cobalt, restrained ticket accents and a functional lineup. | Confirmed actual light background, no old hero art request, and inspected final desktop and touch screenshots. |
| 2. First useful action | Rendered the first three dates from the event source, including day, city, time and actionable event detail. | Confirmed ordering and new Letterpress fixture; opened Orbit Room directly from the lineup on desktop and 390px touch. |
| 3. Programme depth | Added eight written fictional listings across three cities, with unique programme times, venue and access notes and tiers. | Found 14 listings overall and verified the Reading Room's 6:20 PM reading and moveable seating note. |
| 4. Location discovery | Added city shortcuts before the main list, sharing structured filter state without including arbitrary search text. | Mumbai shortcut returned five events and set only the city parameter; clearing returned all events. |
| 5. Interests and dates | Added Talks, Outdoors, March, date-first list cards and compact labels. | March produced three results and exposed the new editing-room screening; music shortcut found four results; desktop filter combinations still work. |
| 6. Inclusive planning | Extended explicit step-free annotations and kept grouped export scoped to shown events. Added UTC end time alongside the start. | Filtered seven qualifying events into a seven-entry ICS, excluded Orbit Room, and checked the workshop's 10:30–12:30 UTC window. |
| 7. Sold-out recovery | Added bookable alternatives ranked by city, interest and date. Switching stays in the same detail panel. | Opened Listening Room, chose an available alternative, confirmed new heading focus, and confirmed Escape restored the original listing's focus. |
| 8. Cross-tab booking | Revalidated simulated inventory before confirmation. | Opened two Chromium tabs with an identical two-seat Balcony selection, confirmed in one, and verified the stale checkout was rejected in the other. |
| 9. Wallet continuity | Revalidated resumable review, confirmation clearing and discard independently of the redesign. | On a 390px touch page, closed/reloaded, used the wallet to return back to the same 2-pass review, confirmed ₹0 and discarded a second pending draft. |
| 10. Phone navigation | Preserved dedicated safe-area browse and wallet controls; improved first-glance arrangement and testing with reduced motion. | 320px and 390px had no horizontal overflow; dock had 44px targets and navigated with heading focus; reduced-motion scroll behavior was auto. |
| 11. Runtime budget | Removed the decorative SVG resource and reused formatters while rendering the larger catalogue. | Loaded assets are self-hosted and the four public files measured under 64 KB before compression, with no page errors during core flows. |
| 12. Release | Published to the existing project and checked the public revision against test input. | Verified anonymous entry point, active security policy, exact linked file bytes, and current desktop/mobile Chromium captures. |

The inventory, facilitation, venue details, ticket prices and tickets are illustrative; no payment, user information, or third-party delivery occurs.

### Random-draw 3D planning detail (extends pass 6)

- Open **Explore a sample venue in 3D** in any event's detail panel. The illustrative layout uses actual XYZ points, camera yaw and pitch, orthographic projection, and face-depth ordering to draw a stage, audience zones, and entrance route. Venue/access remains fictional; no seat is assigned or location certified.
- Entry, Audience, Stage, rotate buttons and top view work with touch or keyboard (Left/Right/Home on the model). Controls describe the selected area in text. Reduced motion needs no separate animation workaround because rendering is discrete, and the model has no external assets, WebGL, or animation loop. The diagram is drawn only on opening the section and a textual description remains when the renderer does not load.
- Chromium confirms rotation changes projected geometry, keyboard reverses it, top view removes visible height faces, step-free text and stage/audience notes stay truthful to the scenario, the 390px touch controls work under reduced motion, and booking still proceeds from the same panel. Home and venue feature captures are actual browser images. Final payload remains under 64 KiB pre-compression.

The portfolio deep link is `/?event=open-frame&view=venue`: it opens Open Frame and expands and focuses its illustrative model. Closing removes both view parameters; ordinary event links still open the detail without expanding the model. Verified in Chromium desktop and 320px/390px touch contexts, including passing keyboard focus and top-view taps.

## Product-led visual follow-up

The homepage now starts with the actual, interactive Open Frame venue model. It is not a screenshot, dialog launcher, accordion, or autoplay effect. The same XYZ projection used in event details draws the default view immediately; every rotate, top, and area control updates it in place. The first viewport exposes it on 320px and 390px phones, with 44px controls, keyboard rotation, and a static labeled diagram if the renderer is unavailable. The separate event details and portfolio deep link remain available.

The high-contrast ink/cobalt hierarchy, restrained blush panel, visible booking entry, accessible model labels, and concise January row were reviewed from actual desktop and touch renders. The complete interaction suite covers the inline renderer, static fallback, reduced motion, separate direct route, and booking regression. The revised payload remains under 72 KiB before compression, with no additional external resource or animation loop.
