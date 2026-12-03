import { loadListings } from "./CatalogModel.js";

const { useEffect, useState } = window.React;

export function seatStatus(seats) {
  if (seats === 0) return "Sold out";
  if (seats === 1) return "Low stock";
  return "Available";
}

export function useCatalog(screen, value) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);
  const request = JSON.stringify([screen, value, attempt]);

  useEffect(() => {
    const controller = new AbortController();
    loadListings(screen, value, controller.signal).then(rows => {
      if (controller.signal.aborted) return;
      const items = rows.map(row => ({ ...row, seatStatus: seatStatus(row.seats_remaining) }));
      setResult({ request, status: items.length ? "ready" : "empty", items });
    }).catch(error => {
      if (controller.signal.aborted) return;
      console.error("SlotDrop could not load listings.", error.message);
      setResult({ request, status: "error" });
    });
    return () => controller.abort();
  }, [screen, value, request]);

  return {
    ...(result?.request === request ? result : { status: "loading" }),
    retry: () => setAttempt(previous => previous + 1),
  };
}
