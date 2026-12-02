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
