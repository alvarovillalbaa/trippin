# Integration availability

Last updated: 2026-10-28

Verified against official provider documentation on 20 October 2026. Seed trips, events, people, reservations, and prices are sample data. No travel purchase is made by Trippin.

| Surface | Implemented behavior | Live setup or restriction |
| --- | --- | --- |
| Map | Leaflet, OpenStreetMap public tiles, selected stops, external walking directions | Follow [tile usage policy](https://operations.osmfoundation.org/policies/tiles/); attribution retained, no prefetch/offline bulk downloads. Switch to a commercial tile service before substantial traffic. |
| Weather | Current temperature from Open-Meteo with visible unavailable state | [API documentation](https://open-meteo.com/en/docs); public endpoint is for noncommercial use. Use a commercial plan before monetization. |
| Itinerary snapshots | Browser-generated fragment links and file downloads | Anyone with the link can read the included itinerary. No public directory or join requests. |
| EVE | Real framework integration and optional streaming assistant | See [EVE setup](eve.md). Disabled by default until explicitly enabled with model access. |
| Airbnb | External search and manual reservation capture | [Approved software partners](https://www.airbnb.com/software-partners) and [API terms](https://www.airbnb.com/help/article/3418) do not establish open consumer inventory access. |
| Booking.com | External search and saved stays | [Demand API prerequisites](https://developers.booking.com/demand/docs/getting-started/prerequisites): managed affiliate contract, token, affiliate ID. |
| Flight status | FlightAware status lookup, provenance, retrieval time; manual flight wallet | [FlightAware AeroAPI](https://www.flightaware.com/commercial/aeroapi/) requires a usage key. See [adapter setup](providers.md). Live provider verification awaits credentials. |
| Flight purchases | External flight discovery and reservation capture | [Duffel](https://duffel.com/docs/guides/getting-started-with-flights) live booking needs verified account, token, payments, and explicit checkout. Native ticket issuance is not shipped. |
| Meetup | External event/community discovery | [API access](https://help.meetup.com/hc/en-us/articles/41453576628749-How-can-I-get-access-to-Meetup-s-API) needs Pro and OAuth approval; GraphQL. |
| Luma | External discovery | [API](https://docs.luma.com/reference/getting-started-with-your-api) needs Plus and a key scoped to an owned calendar; not a universal city feed. |
| Ticketmaster | Server-side event search when configured; external checkout | [Discovery API](https://developer.ticketmaster.com/products-and-docs/apis/discovery/) needs a key. Native purchase requires approved Partner API access. See [adapter setup](providers.md). |
| Strava | External club search; first-party manually entered trip activities | [API policy](https://www.strava.com/legal/api_policy) restricts AI and agent-mediated data use. No Strava data enters EVE. OAuth import requires explicit provider approval of the full use case. |
| Bank expenses | Manual preferences, CSV import, optional Plaid Sandbox Link with aggregate preference preview | [Sandbox setup](bank.md). No production bank linking. Real accounts require consent-based Link, backend authorization, production/product approval, and geography-specific onboarding. Tokens and transactions are not persisted. |
| Destination search | Public Open-Meteo city geocoding, explicit city selection | [Geocoding API](https://open-meteo.com/en/docs/geocoding-api) public endpoint is for noncommercial/prototype use; subscribe before commercial use. |

## Previously published plans

[Before upgrading](browser-edition.md), resolve existing publications in the previous edition. Browser management records and private workspace backups are distinct. Historical publication behavior is recorded in the [management receipt](results/2026/10-28/community-management.md).
