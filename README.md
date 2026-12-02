# Night/Shift | Dyvona event booking demo

An independent city guide and simulated ticketing demo for fictional 2027 events in Mumbai, Bengaluru, and Pune. The bright, browse-first marketplace includes a clickable lineup and fourteen original fictional events across January–March in six interests. It uses dependency-free HTML, CSS, JavaScript, and an original ticket mark. Filter for step-free options, inspect an interactive fictional venue layout in 3D, export the shown events to a calendar, or resume an unconfirmed selection in the ticket wallet. It never asks for personal or payment data, sends nothing, and creates no valid admission tickets.

Run `python3 -m http.server 4173 --directory public` and open http://localhost:4173. Vercel deploys the static `public/` directory. Use localhost or HTTPS for Web Crypto and clipboard features; copying falls back to a selectable field where clipboard access is blocked.

To run browser tests: install `playwright`, run `npx playwright install chromium`, and execute `node test/browser.cjs`. Set `SCREENSHOT_PATH` if you need a fresh desktop capture. See [verification](docs/verification.md) for refinements and checks.

Shared event availability is intentionally not implemented. Tickets and favorites are demos stored only in the current browser when local storage is available. Shared inventory, payments, delivery, identities, and real event data would require a separate backend and vendor integrations.
