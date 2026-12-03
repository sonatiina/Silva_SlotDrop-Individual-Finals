import { SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY } from "./config.js";

async function readListings(filters, signal) {
  const url = new URL("/rest/v1/listings", SUPABASE_URL);
  url.search = new URLSearchParams({ select: "*", ...filters });
  const response = await fetch(url, {
    headers: { apikey: SUPABASE_PUBLISHABLE_KEY },
    signal,
  });
  if (!response.ok) throw new Error("Listings request returned HTTP " + response.status);
  return response.json();
}

export function loadListings(screen, value, signal) {
  if (screen === "detail") return readListings({ id: "eq." + value, limit: "1" }, signal);
  if (screen === "home") {
    return readListings({ id: "in.(laro-mug,bumi-freeform,sip-open)", order: "name.asc" }, signal);
  }
  const filters = { order: "name.asc" };
  if (value) filters.category = "eq." + value;
  return readListings(filters, signal);
}
