# Tests and verification boundaries

## Browser edition · 21 December 2026

Run `node --test tests/unit/browser-edition.test.mjs tests/unit/travel-entry.test.mjs tests/shared-plan.test.mjs` with Node 24. With project dependencies installed, also run the navigation, recovery, save-guard and editor callback suites below. Old account and community callback tests remain as `*.historical.mjs` beside their former paths for the [pre-transition source](https://github.com/alvarovillalbaa/trippin/tree/9ab06abe8b1bd8c3ae0f5c107bd862ce03db848d). They are outside current test discovery. Preserve their original results. See [the browser edition](../docs/browser-edition.md) for the new acceptance scope.

## Previous edition · 19 November 2026

The [consumer release status](../docs/results/2026/11-16/consumer-release-status.md)
owns the current proof and publication snapshot. The latest confirmation/recovery
packet passes **93 controls**, type generation/checking, Next/Eve builds and both
[RC-N01/RC-N02 journeys](../docs/results/2026/11-16/consumer-release-status.md#source-and-isolated-qualification)
on Node 24.21.0. Native Web Locks, file selection and downloads were exercised
in desktop Chromium with declared authored corruption/guest boundaries. The
packet and its 142-second CI budget are closed; real-provider hosted app behavior
remains separate.

The approved SMTP/template check separately verifies actual signed own-mailbox
delivery with a direct HTTPS confirmation anchor, the same confirmed provider
identity and local logout. Controlled verification returned `otp_expired` after
prior token consumption; that provider-only packet did not prove a first click
or hosted application behavior. Later hosted packets qualify their separate scope.
Its one-message allowance is closed. A separate hosted API check now passes
signup, signed direct email, login, cookie-jar session lookup and logout. Its
one-email allowance is also closed; controlled verification found the token
already consumed. [Existing-account native sessions](../docs/results/2026/11-18/hosted-auth-sessions.md)
now pass login, native cookies/reload, provider renewal after access-cookie
removal and visible logout in desktop/narrow Chromium. [Fresh native signup and
controlled first click](../docs/results/2026/11-19/hosted-auth-confirmation.md)
now pass all request/redirect/source/privacy/cleanup gates; local Storage Guard
still prohibits heavy runtime and scoped remote runners supply browser proof.
Do not resend or replay closed QA packets. The later hosted authored-error
H-U02 check also verifies actual fragment scrubbing, sanitized alerts, Email
focus, contained390px geometry and computed12px/13px text with contrast above4.5:1.
That authored error does not substitute for the distinct real received-link case.

The [Next security repair](../docs/results/2026/11-18/next-security-release.md)
records a fresh complete-graph audit,42 selected Auth/entry/usage controls,
seven authored ownership/environment controls, type checks and Next/Eve builds.
Its exact source/artifact and normal cleanup checks do not extend the older
native case identities or establish real-provider browser acceptance.

Use Node 24, matching `package.json`. These focused frontend checks use existing
source and dependencies; no browser, provider, account or server is started:

```sh
node --test tests/unit/travel-entry.test.mjs
node --test tests/unit/travel-backup-ui.test.mjs tests/workspace-backup-ui.test.mjs
node --test tests/unit/trip-costs.test.mjs tests/unit/trip-settings.test.mjs \
  tests/unit/new-trip-dates.test.mjs tests/unit/travel-navigation.test.mjs
node --test tests/unit/corrupt-workspace-recovery.test.mjs \
  tests/unit/workspace-recovery-ui.test.mjs tests/unit/travel-backup-ui.test.mjs
```

Manual actions run through the real reducer against the latest queued state;
actual completion effects are exercised separately from input-validation
fixtures. Accepted edits remain distinct from durable saves. Restore tests
execute real teardown only after verified persistence. Run these focused controls
with:

```sh
node --test tests/unit/manual-trip-edits.test.mjs \
  tests/unit/manual-trip-edit-ui.test.mjs tests/unit/restore-dialog-intent.test.mjs
```

The entry checks exercise empty workspaces, guest/account storage separation,
legacy projection, trip allowances, Maps links and public-plan recovery. The
backup and recovery checks execute actual callbacks with authored React,
storage, file and transport boundaries. They do not mount React or prove native
file selection, layout, application cookies or a real provider. Callback checks
need the existing TypeScript compiler; `TRIPPIN_TYPESCRIPT_PATH` can select an
already available compiler when this checkout has no installed dependencies.
Do not install an environment only to run these commands below Storage Guard's
reserve. The default shell runtime may differ from the required Node 24; check
`node --version` before interpreting results.

Allowance, cost, final-trip deletion, date, URL and focus checks use actual
source with authored boundaries. Alternative/day/map controls exercise real
callbacks with authored state and DOM; CSS declarations do not prove layout.
Earlier isolated native packets remain closed at their recorded source and
budget. Their guest transport and synthetic save-refusal boundaries do not
qualify production or real Auth. The release status above links their immutable
public proof without requiring publication of every local operational artifact.

```sh
node --test tests/unit/custom-alternatives.test.mjs \
  tests/unit/itinerary-days.test.mjs tests/unit/workspace-map.test.mjs
```

Run save and form boundaries with the existing compiler on Node 24:

```sh
node --test --test-reporter=spec \
  tests/unit/workspace-saving.test.mjs tests/unit/workspace-forms.test.mjs \
  tests/unit/trip-settings.test.mjs tests/workspace-backup-ui.test.mjs \
  tests/csv-import-state.test.mjs
```

Saving checks extract the actual handlers, navigation controls, focus callback
and unload effect with authored storage/files/DOM and account callbacks. They verify
durable writes before handoff, explicit unsaved departure, latest-memory exports,
file-read cancellation and unsupported-draft refusal. A mocked unload event is
not proof that a real browser will display a prompt or preserve mobile state.

`unit/auth-route.historical.mjs` previously executed the actual server handler with authored
provider responses. Run it only within an explicitly authorized backend-test
scope; it does not qualify Supabase, JWT verification or delivered email.
Temporary QA workflows, budgets and accepted identities remain retired; do not
reuse them for a new candidate. Builds, broad TypeScript checks and local
dev/browser checks require the repo's explicit verification scope and storage
preflight. The [account setup guide](../docs/accounts.md) owns current
configuration and remaining hosted acceptance gates. Recorded real-provider
operations are not tests to replay during routine frontend work.

## Historical browser-client packets

The T2 [flight-clock checks](unit/flight-times.test.mjs) run with
`node --test --test-reporter=tap tests/unit/flight-times.test.mjs` on Node24+.
Eight authored native Intl/view-model identities cover airport zones, overnight
dates, DST transitions, half-hour offsets, fallback/missing times and independent
schedule/estimate/actual presentation. Run under UTC and America/Los_Angeles;
profiles overlap and are not additive identities. No provider, browser or React
render executes. [Result and initial failure](../docs/results/2026/11-14/flight-times.md).

The [story and profile packet](../docs/results/2026/11-11/story-profile.md)
accepts two new desktop/narrow journeys at `a0ac95b2`, run `42988063370`.
They cover saved completion, unique-place counts, country/event badges and
actual 1080 by 1350 PNG downloads, followed by UI undo and exact restoration.
The earlier itinerary, wallet, stay and portability scopes retain their
original evidence. The temporary workflow is disabled.

L01/L02 [passed their first invocation](../docs/results/2026/11-07/itinerary-lifecycle-attempt-1.md)
at preparation `562876d25a59e91fba22a5a009729e0dcb26cc1b`, against the
separately pinned baseline production deployment. These identities are closed;
a new concern needs a separately reviewed packet rather than an automatic replay.

The existing creation/share and ten CSV/backup/zoom scopes are closed; their
original receipts under `docs/results/` retain their sources and proof limits.
No existing package script, historical fixture or suite is changed here.

`integration/browser/itinerary-lifecycle.mjs` declares **tier2 / integration**.
It uses the app's explicitly labeled authored Munich sample in actual fresh
Chromium contexts, actual UI controls, read-only storage observations and reload.
Application handlers, persistence and serializers are not mocked or called
directly. This focused browser-client scope does not claim a replica database,
production data, configured backend integration or full-stack E2E acceptance.

L01 runs at desktop size; L02 runs at narrow size with supported touch emulation.
Each marks the coffee stop done, toggles it back to planned and marks it done
again before reloading. It then performs skip → restore and swaps the garden
for its authored museum alternative. Actual day counts/estimates, statuses,
stable alternative IDs/time/linkage, untouched values and reloads must agree
across eleven named observations per profile.
There are exactly two identities, one browser, sequential contexts and no retry.

Invoke deliberately through `scripts/run-itinerary-lifecycle-checks.mjs`, an
operational supervisor rather than a default-suite collector. Follow the
[proposal](../docs/proposals/itinerary-lifecycle-checks.md). No app dependency,
build, server, real account, API mutation, provider or model is needed. Public
HTML/static reads stay real and each root navigation must match the pinned
deployment. APIs, weather, tiles and known fonts are blocked/counted; unexpected
reads, writes, WebSockets and page errors fail. Hashes of public responses are
observations, not compiled-source byte-equivalence proof.

Retain original partial/error outputs and source/deployment bindings before
assertions. Acceptance requires normal browser/context closure and owned
process/storage teardown. Interrupted or uncertain cleanup is not a pass.

## Linked wallet W01/W02

The [wallet contract](../docs/proposals/linked-wallet-checks.md) covers the first
desktop/narrow linked-reservation reconciliation journeys. The Tier 2 driver is
`integration/browser/linked-wallet.mjs`; its operational supervisor is
`scripts/run-linked-wallet-checks.mjs`. Both profiles use actual controls and
private authored sample data; whole-workspace originals and independent ledger
expectations retain before/after-reload evidence. No backend/provider or full
E2E claim follows. The earlier accepted suites remain unchanged and are not rerun.

Attempt 1 [failed before saving](../docs/results/2026/11-07/linked-wallet-attempt-1.md).
Its originals/source remain preserved. Candidate 2 changes only five nested-select
label matchers and adds bounded read-only dialog/control observations; it keeps
the same wallet cases and every original state, ledger and safety gate.

The [second receipt](../docs/results/2026/11-07/linked-wallet-attempt-2.md) accepts both revised cases at
`9a755d6e6d004e4210bf3ac7f000313a211701ec`. Actual dialog/select
observations, complete wallet transitions and baseline restoration passed.
First failure originals remain unchanged; no acceptance was carried from them.

## Stay comparison S01/S02

The [stay contract](../docs/proposals/stay-comparison-checks.md) covers two new
desktop/narrow private-browser journeys. The driver is
`integration/browser/stay-comparison.mjs`; the supervisor is
`scripts/run-stay-comparison-checks.mjs`. Each observes the actual temporary
calculator, independent rounded totals/input bounds and the zero-night case,
with twelve whole-workspace observations and four real root navigations.
One authored same-day trip is created/deleted through UI; calculator-only edits
preserve saved bytes and final workspace bytes restore the guarded baseline.
Include the independent EUR 1.005 → 1.01 observation without replaying old cases.

The prepared source directly follows the reviewed runtime commit. A later
main-only manual workflow receives immutable source/runtime/deployment inputs;
it does not install, build or serve application code. Keep pinned tools,
provider/API refusal, original HOME, bounded original outputs, strict source
guards and normal owned browser/process/scratch closure. No local heavy runtime
is permitted below Storage Guard. Preparation/source parsing is not acceptance;
no backend, live prices/assistant, physical-device or full-product proof follows.

The [first S01/S02 packet failed](../docs/results/2026/11-08/stay-comparison-attempt-1.md)
at the narrow My trips composite wait. Preserve all first originals. The changed
candidate adds a precise optional-count matcher plus actual bounded button/badge
observations. Its independent supervisor keeps every original fixture, golden,
raw-workspace, network and cleanup gate and pins the three failed originals.
Both cases run afresh; the earlier desktop pass is not carried into acceptance.

The [second stay receipt](../docs/results/2026/11-08/stay-comparison-attempt-2.md)
passes both profiles together at `7e3ac5de`, run `42447910545`: 24 exact
workspace originals, 84 native edits, eight root observations and four dialogs,
with independent cents/half-cent/zero-night expectations, final raw restoration
and normal owned cleanup. Actual navigation metadata is retained. The first
failure stays false; this closed packet adds no live-provider/model, backend,
device or full-product acceptance.
