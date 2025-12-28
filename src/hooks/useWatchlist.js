export default function useWatchlist() {
  const get = () => JSON.parse(localStorage.getItem("watchlist") || "[]");

  const add = (anime) => {
    localStorage.setItem("watchlist", JSON.stringify([...get(), anime]));
  };

  return { watchlist: get(), add };
}
