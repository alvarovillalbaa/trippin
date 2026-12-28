# One active trip, browser-local storage

Product decision of 21 December 2026. A user can retain several trips and work on one selected trip at a time. Opening another plan must never replace unrelated trips. There is no requirement to register or operate a trip database.

## Implementation boundary

- [Entry](../components/travel-app.tsx) opens the existing anonymous localStorage namespace directly. The [storage helpers](../lib/account-workspace.ts) still isolate old account keys, preserve the v1 source, validate backups and refuse automatic overwrites of corrupt data.
- The [editor](../components/workspace.tsx) saves and verifies browser writes, retains local preferences and the trip selector, and keeps explicit backup and recovery. Quota errors should leave the tab open with retry and export actions. Saving one trip should never discard another.
- The account and community routes are removed. A retired directory URL is explained locally. Snapshot links (`#plan=`) continue to use [the existing projection](../lib/trip.ts). Read the itinerary before sharing. A copied link is readable by its holder and does not update when the original changes.
- Map tiles, weather, optional provider tools, the sandbox bank integration and the assistant retain their own network boundaries. The decision concerns trip storage and access. This change does not provision, disable or delete any live provider data or credentials.

## Transition before release

1. Preserve [the previous release](https://github.com/alvarovillalbaa/trippin/tree/9ab06abe8b1bd8c3ae0f5c107bd862ce03db848d) for rollback. Keep the same origin when upgrading to retain browser storage. A different domain, protocol, browser profile or device needs an explicit backup transfer.
2. On each device, open the former account and export its trips before switching. In the browser edition, use **Export current trips** in **Your trips** to save an existing guest workspace before restoring a different backup. Restoring replaces the selected browser space. Keep the two backup files separately and restore only the one you choose. On shared devices, use backups you exported from your own account.
3. Review previously published plans and outstanding requests in the previous edition. Confirm unpublishing there first. Resolve uncertain outcomes before retiring the service. Original access records stay local, separate from a backup. This edition preserves those records and blocks unsafe deletion of previously published trips. It cannot revoke older publications.
4. Sign out of the old edition before retiring account access. Check that exported backups reopen with matching itinerary, reservations and costs. Preserve a recovery path for previous users until the transition is confirmed.

## Acceptance checks

Use authored data and a new test identity. Exercise first visit, creation, editing, reload, trip switching, explicit export and restore, last-trip deletion, corrupt storage, quota error, and stale file reads. Import a valid snapshot with and without pre-existing trips. Verify a retired directory link and a stale confirmation fragment cannot trigger a provider call. Check desktop and narrow browser profiles, inspect requests for absent account and community calls, and verify that former account keys and unrelated browser records remain byte-identical. Keep [historical release evidence](results/2026/11-16/consumer-release-status.md) distinct from new browser and build results.
