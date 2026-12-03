# SlotDrop Individual Finals

Browse eight Metro Manila pottery and painting workshops from the SlotDrop group catalog. Listed prices are the published prices carried over from the catalog. Seat counts are course simulations.

## Demo Link

https://drive.google.com/file/d/165nCnsKgEUVoRA31GNtdeQ_GEWhI98-o/view?usp=sharing

## Run locally

1. In Supabase SQL Editor, run `db/schema.sql` once in a blank project, then `db/seed.sql`. If using the already seeded SlotDrop individual project, skip this step.
2. Copy `config.example.js` to `config.js`. Enter your Supabase project URL and publishable key. Keep `config.js` local.
3. In the repo folder run `python3 -m http.server 3000` and open http://localhost:3000. Internet access is needed for React, Babel and Supabase.

## How it works

- `CatalogModel.js` requests featured, filtered or individual listings from Supabase.
- `CatalogViewModel.js` handles request state, Retry and the derived seat status.
- `Catalog.js` renders Home, Browse and Detail.
- `listings` stores workshop data and permits public reads through RLS. `orders` and `order_items` are empty with no client access.

## Demo and limitations

Try `#browse?category=painting` for one result, `#browse?category=woodworking` for an empty list and `#detail?id=missing` for an unknown workshop. In Chrome DevTools, use Network throttling for loading and Offline for the error. Restore connectivity and click Retry. Check all screens at 375 px.

Availability is simulated. The app supports browsing and viewing workshops. It does not take bookings or payments.
