import { useCatalog } from "./CatalogViewModel.js";

const { useSyncExternalStore } = window.React;
const pesos = new Intl.NumberFormat("en-PH", {
  style: "currency", currency: "PHP", maximumFractionDigits: 0,
});

function watchLocation(listener) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}

function Listing({ item, detail = false }) {
  return <article className="listing">
    <div className="meta"><span>{item.category}</span><span className="badge">{item.seatStatus}</span></div>
    {detail ? <h1>{item.name}</h1> : <h3>{item.name}</h3>}
    <p>{item.studio} · {item.location}</p>
    <p><strong>{pesos.format(item.price_php)}</strong> · {item.duration_minutes} min</p>
    {detail
      ? <p>{item.seats_remaining} demo seats remaining</p>
      : <a href={"#detail?id=" + encodeURIComponent(item.id)}>View workshop <span aria-hidden="true">→</span></a>}
  </article>;
}

function Results({ screen, value, catalog }) {
  if (catalog.status === "loading") return <p role="status">Loading workshops…</p>;
  if (catalog.status === "error") return <div role="alert" className="notice">
    <p>We couldn’t load the workshops. Try again in a moment.</p>
    <button onClick={catalog.retry}>Retry</button>
  </div>;
  if (catalog.status === "empty") return <div className="notice" role="status">
    <p>{screen === "detail" ? "Workshop not found for ID “" + (value || "(missing)") + "”."
      : screen === "home" ? "There are no featured workshops right now."
      : "No workshops found for “" + (value || "all categories") + "”."}</p>
    <a href="#browse">Browse all workshops</a>
  </div>;
  if (screen === "detail") return <Listing item={catalog.items[0]} detail />;
  return <div className="grid">{catalog.items.map(item => <Listing key={item.id} item={item} />)}</div>;
}

function App() {
  const hash = useSyncExternalStore(watchLocation, () => window.location.hash);
  const [page, query] = hash.slice(1).split("?");
  const params = new URLSearchParams(query);
  const screen = page === "browse" || page === "detail" ? page : "home";
  const value = params.get(screen === "detail" ? "id" : "category") || "";
  const catalog = useCatalog(screen, value);
  return <>
    <header><div className="shell bar">
      <a className="brand" href="#home">SlotDrop<span>.</span></a>
      <nav aria-label="Main"><a href="#home" aria-current={screen === "home" ? "page" : undefined}>Home</a>
        <a href="#browse" aria-current={screen === "browse" ? "page" : undefined}>Browse</a></nav>
    </div></header>
    <main className="shell">
      {screen === "home" && <>
        <div className="hero"><h1>Find a pottery or painting workshop in Metro Manila.</h1>
          <a className="button" href="#browse">Browse workshops →</a>
        </div>
        <h2>Featured workshops</h2>
      </>}
      {screen === "browse" && <>
        <h1>Browse workshops</h1>
        <label className="filter">Category
          <select value={value} onChange={event => {
            const category = event.target.value;
            window.location.hash = category ? "#browse?category=" + encodeURIComponent(category) : "#browse";
          }}>
            <option value="">All workshops</option>
            <option value="pottery">Pottery</option>
            <option value="painting">Painting</option>
            {value && !["pottery", "painting"].includes(value) && <option value={value}>{value}</option>}
          </select>
        </label>
      </>}
      {screen === "detail" && <a className="back" href="#browse">← Browse workshops</a>}
      <Results screen={screen} value={value} catalog={catalog} />
    </main>
    <footer className="shell">Course demo. Seat availability is simulated.</footer>
  </>;
}

window.ReactDOM.createRoot(document.getElementById("root")).render(<App />);
