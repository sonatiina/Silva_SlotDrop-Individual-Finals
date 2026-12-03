# Reflection

Answer in your own words after running the project. Keep the total under 400 words.

1. What does Row Level Security do that hiding the key does not?
    Row Level Security lets PostgreSQL enforce which rows a client can access, even if someone makes requests outside the app. SlotDrop’s browser uses a publishable key. The database grants clients read access to workshop listings and keeps the order tables private.

2. Why does the computed field belong in the ViewModel?
    Supabase stores `seats_remaining`. The ViewModel turns that number into a `seatStatus` label for the UI. Keeping the label in the ViewModel means it stays consistent with the seat count and can be reused on the workshop cards and Detail screen.

3. Why is HTTP 200 with an empty array correct for a filter with no matches?
    The request succeeded and Supabase applied the filter. An empty array means there were zero matching rows, so the app can show its empty state.

4. Which request state was hardest to build, and what did you learn?
    The error state took the most troubleshooting for me. The page loaded on my Mac, but the workshops initially showed “Failed to fetch.” Checking the request in DevTools helped me see that the page and its data request can succeed or fail separately. The Retry button gives users a way to try the request again without reloading the whole page.

5. Which file holds each MVVM layer, and what does it do?
    `CatalogModel.js` builds and sends requests to Supabase. `CatalogViewModel.js` handles loading, empty, error, and ready states, along with Retry and `seatStatus`. `Catalog.js` renders the screens and displays the active state.

6. What is one specific way this build is worse than the GC2 build?
    In GC2, a user could go through checkout and save a booking. This version ends at the workshop details. The seats are simulated, so users can browse availability but cannot reserve a spot.
