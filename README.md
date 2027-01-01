# trippin

<!-- project-family:start -->
> **Project family:** [Web & Creative Apps](https://github.com/alvarovillalbaa#web-and-creative-apps) · **Area:** Travel
<!-- project-family:end -->

**Know what a trip costs before you add a day.** Change a daily allowance and see its effect on the whole trip.

[Interactive example](docs/launch/index.html) · [Watch 30 seconds](docs/launch/demo.mp4) · [Five workflows](docs/launch/use-cases.md) · [Implementation notes](docs/product.md) · [Contribute](CONTRIBUTING.md) · [License](LICENSE)

[![trippin offline example showing weekend by rail](docs/launch/preview.png)](docs/launch/demo.mp4)

### Try the example

Download [index.html](docs/launch/index.html) with **Download raw file** and open it locally. Select **Weekend by rail**, then set **Daily allowance** to **+ €10 per day**. An extra €10 per day adds €20 across the weekend. Save the example as JSON to inspect the inputs and result. The film shows this standalone example. No login, installation or API key is required.

Illustrative budgets in euros. This local calculator makes no bookings and saves no trip.

### Get started

Use Node 24 from a clean checkout. The command starts the development app. Follow [account setup](docs/accounts.md) for connected features. Use the portable calculator below without an account.

```sh
npm ci && npm run dev
```

## Project reference

Last updated: 2026-11-19

A flexible travel workspace for the days you have, and the things you stumble into.

The current local iteration opens on a consumer landing page with signup/login and an empty travel space. No fictional profile or sample trips are created for new users. Plans, reservations and the full budget live inside the selected trip; daily food/transport allowances are now trip-specific. Each day has ordered, multi-stop Google Maps links. The standalone Discover page and desktop sidebar are removed; trip-specific events and shared-trip management remain available.

The [current release status](docs/results/2026/11-16/consumer-release-status.md#current-status) separates source-specific acceptance, deployment and provider proof. The consumer edition is live through [PR #3](https://github.com/alvarovillalbaa/trippin/pull/3). Preview and production Next/Eve builds pass; actual homepage and hosted Auth API checks pass. The latest confirmation/recovery packet's93 controls and two native journeys remain closed at their accepted source. [Real-provider hosted browser sessions](docs/results/2026/11-18/hosted-auth-sessions.md) now pass on desktop and narrow touch-emulated Chromium.

[Account setup](docs/accounts.md) explains the Supabase Auth adapter, HttpOnly sessions, separate account/guest browser storage and lossless recovery. Actual hosted signup, direct signed email, login, native-cookie reload, provider renewal and logout pass. An earlier controlled confirmation found its token already consumed; that earlier cause remains unknown. The [fresh native signup and controlled confirmation-link packet](docs/results/2026/11-19/hosted-auth-confirmation.md) now passes both stages with complete redirect interception and confirmed local session cleanup.

The [consumer delivery summary](docs/results/2026/11-19/consumer-completion.md) maps the requested behavior, reliability repairs, rendered account-feedback improvements and source-specific proof.

Built with Next.js, React, Leaflet/OpenStreetMap, and Vercel EVE. Node 24 is required by EVE.

```sh
npm ci
npm run dev
```

Live app: **[trippin-theta.vercel.app](https://trippin-theta.vercel.app/)**.

`npm run build` creates the production application. `npm run check` checks the TypeScript contracts. Read [the product contract](docs/product.md), [integration availability](docs/integrations.md), [travel API setup](docs/providers.md), [Sandbox bank setup](docs/bank.md), and [EVE setup](docs/eve.md).

Dependencies are locked for `npm ci`. The [dependency repair](docs/results/2026/11-14/dependency-review.md)
upgrades Eve to0.88.1 with patched Undici8.12.3 and migrates the assistant to
native v27 messages, interactions and usage limits. The recorded graph audits
clean;13 focused authored checks, TypeScript and both builds pass remotely.
Live AI and browser acceptance remain separate.

Next is now pinned to16.4.6. The [security repair qualification](docs/results/2026/11-18/next-security-release.md)
passes a complete dependency audit,42 focused controls, type checks and both
builds in an isolated runner. Only its ten coupled Next-family entries change;
deployment and real-provider browser evidence retain their separate boundaries.

Create trips worldwide with city search; edit dates, budget, and daily stops; skip or swap plans; compare stays by price and commute; track reservations and actual expenses; export a travel story card. Choose the events you are open to, find them within your trip dates, and confirm an editable itinerary stop and EUR admission estimate. Completed events earn individual badges alongside country milestones. Trips, itinerary choices, reservations, expenses and your profile persist in your browser. Stay-comparison inputs are temporary scratch estimates and reset when the calculator remounts or the page reloads. Export a backup before clearing site data. Older saved workspaces can contain labeled sample trips; their original storage is preserved. Prices are planning estimates and provider purchases happen externally.

CSV expenses use EUR; an explicit foreign, blank or ambiguous currency column is rejected. Compact backups preserve private workspace data and restore within the existing workspace limit; oversized or unsupported in-memory data remains exportable as a recovery archive. Restore validates the file and saves it before replacing current trips. See the [CSV/backup repair](docs/results/2026/10-27/csv-backup-repair.md) and [ten passing hosted desktop/narrow Chromium cases](docs/results/2026/11-05/csv-backup-checks.md), including actual download/restore/reload and safe navigation during map zoom.

Overlapping CSV reads append against the latest trip and workspace limits. Reads for a deleted or restored trip are ignored; newer edits survive. See the [CSV state repair](docs/results/2026/10-27/csv-import-state.md).

The [first itinerary lifecycle receipt](docs/results/2026/11-07/itinerary-lifecycle-attempt-1.md)
passes desktop and narrow touch-emulated private-browser journeys for completion
reversal, skip/restore and the existing garden/museum alternative. Whole-workspace
reloads, stable IDs/linkage and EUR 25 → 16 → 25 → 37 day estimates passed on
the labeled sample. This does not accept providers, real travel prices or devices.

The [second manual-wallet receipt](docs/results/2026/11-07/linked-wallet-attempt-2.md) passes the linked event-reservation
and actual-expense flow in desktop/narrow private Chromium. Save EUR 20, edit the
same reservation to 24, record actual 18, remove the reservation while retaining
its expense against the admission, then delete it: totals 687 → 695 → 699 → 693
→ 693 → 687 and exact original workspace restoration passed after real reloads.
The first failed selector attempt remains preserved. These are authored private
samples; no real reservation, purchase, bank or provider was exercised.

The [second stay-comparison receipt](docs/results/2026/11-08/stay-comparison-attempt-2.md)
passes both desktop and narrow touch-emulated Chromium journeys afresh: bounded
manual inputs, complete option totals rounded to cents, explicit ties and a
same-day trip with zero overnight nights. At EUR 20/hour, displayed totals
331.67 and 354.33 yield a 22.66 difference; the half-cent example rounds 1.005
to 1.01. Twenty-four whole-workspace observations, authored-trip creation/removal
and real reloads restore the exact original private sample. The first failed
selector attempt remains preserved. This does not verify live prices, transit
routing, physical devices or an assistant/model turn.

Public-plan management entries save before a publication request leaves the
browser. They remain available in **Your profile → Public plans you manage**
after deleting a private copy or restoring a workspace. Separate attempt records
preserve uncertain outcomes across tabs; a lost response is not treated as an
unpublished trip. Fresh publishing access requires browser storage and Web Locks;
existing publishing access keeps its current key. Clearing browser data still
loses that access. See the [management repair and proof limits](docs/results/2026/10-28/community-management.md).

EVE needs model credentials and the Vercel Workflow runtime for durable hosted execution. The public trip directory and requests need `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN`. Missing integrations display explicit setup states. Never put provider secrets into browser environment variables.

Flight results show departure times in the origin airport's time zone and arrival
times in the destination's, with the date and UTC offset visible. Scheduled times
remain alongside the latest estimate or actual time. Missing airport zones use a
labeled UTC fallback. The optional lookup date is a UTC day. See the
[flight-clock repair and verification limits](docs/results/2026/11-14/flight-times.md).

The [story and profile checks](docs/results/2026/11-11/story-profile.md) pass desktop
and narrow touch-emulated journeys for saved completion, country/event badges
and actual PNG downloads. Two completed stops at the same place count once.
The retained exports show four days, two places and three moments after the
sample event is completed. Undo and reload restore the original private sample.
