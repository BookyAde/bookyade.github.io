# Screenshot register

Every image used on the redesigned site is a capture of a real interface. Original sources are kept unchanged; the files in `src/assets/work/` are sanitised presentation copies. Astro converts them to responsive WebP at build time.

| File (src/assets/work/…) | Project and interface | Source | Sanitisation |
| --- | --- | --- | --- |
| keystone-os/keystone-admin-dashboard.png | Keystone OS, admin dashboard (test mode) | Owner-supplied capture previously embedded in the old `index.html` | Client organisation name and admin's full name replaced with "withheld" labels |
| keystone-os/keystone-server-window.png | Keystone OS, host server window | Owner-supplied capture previously embedded in the old `index.html` | LAN IP addresses replaced; operating-system title bar cropped off |
| omsp/omsp-public-home.png | OMSP, public home page | Captured live from omspglobal.org on 2026-12-19 (1440 px viewport) | Cookie banner dismissed with "Essential only"; seasonal greeting closed |
| omsp/omsp-admin-dashboard.png | OMSP, admin dashboard (July 2026) | Owner-supplied capture previously embedded in the old `index.html` | Account email removed; "Localhost" development test row withheld |
| omsp/omsp-membership-form.png | OMSP, public multi-step membership form | Captured live from omspglobal.org on 2026-12-19 | None needed (empty public form) |
| sentinelstream/sentinelstream-dashboard.png | SentinelStream, overview (running locally) | `assets/sentinel-dashboard.png` in this repository | None needed (no personal or infrastructure data) |
| sentinelstream/sentinelstream-event-feed.png | SentinelStream, event feed | `assets/sentinel-event-feed.png` in this repository | None needed |
| care-operations-platform/care-platform-overview.png | Anonymised care platform, admin overview (prototype) | Captured from the `bsp-admin/` prototype in this repository, 2× phone frame | Greeting name, worker and client names and avatars removed; no brand visible |
| care-operations-platform/care-platform-alerts.png | Anonymised care platform, alerts (prototype) | Captured from the `bsp-admin/` prototype | Worker and client names, addresses and avatars removed |
| royalride/royalride-website-home.png | RoyalRide company website, home page | Captured live from royalride.tech on 2026-12-19 (1440 px viewport, first screen only) | None needed: people in the photo are already blurred by the site, and no addresses or contact details are in view |
| royalride/royalride-app-booking.png, -app-wallet.png, -app-safety.png, -app-drive.png | Royal Ride mobile app, current screens | Cropped from the app images published on royalride.tech (`website/public/media/*-9x16.webp` in the RoyalRide repo) | None needed: already public |
| royalride/royalride-admin-analytics.png, -admin-finance.png, -admin-pricing.png, -admin-register.png | Royal Ride staff admin panel | From the RoyalRide repo's own screenshots (`docs/admin-screens/redesign-2`, `docs/pricing-ui-screens`), taken on a local demo database with generated data | Cropped; no real people or real figures |
| royalride/royalride-admin-live-sos.png | Royal Ride admin, Live SOS | Same source, generated demo data | Generated phone numbers and plates covered anyway, in case they match real ones |
| royalride/ride-prototype-home.png (no longer shown) | RoyalRide rider app prototype (working name Wayfare), home | Captured from `rride/dashboard.html` | None needed |
| royalride/ride-prototype-wallet.png | RoyalRide rider app prototype, wallet | Captured from `rride/dashboard.html` | None needed |
| royalride/ride-prototype-choose-role.png | RoyalRide rider app prototype, onboarding role choice | Captured from `rride/onboarding.html` | None needed |

## Portrait

`src/assets/profile/alabi-winner-ojichukwu.jpg` is the owner-supplied professional photo (sent 2026-12-19), cropped to 4:5 for layout. It is a real photograph, not a generated portrait.

## Not used

| Source | Reason |
| --- | --- |
| `assets/omsp-dashboard.png` | Shows a named third party's message and the owner's email; the July 2026 dashboard capture shows the same features more fully |
| `assets/omsp-admin-login.png`, `assets/sentinel-login.png` | Sign-in screens add little evidence; the SentinelStream one shows a personal email address |
| Care platform public landing page (old `index.html`) | The brand name, logo and tagline identify the client and cannot be removed without leaving an empty page |
| Older SentinelStream overview (old `index.html`) | Superseded by the fuller capture in `assets/` |
