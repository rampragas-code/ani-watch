import { useEffect, useState } from "react";
import { getTopAnime } from "../api/jikan";

export default function useInfiniteAnime() {
  const [page, setPage] = useState(1);
  const [anime, setAnime] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    getTopAnime(page).then(d => {
      setAnime(prev => [...prev, ...d.data]);
      setLoading(false);
    });
  }, [page]);

  return { anime, loading, loadMore: () => setPage(p => p + 1) };
}
