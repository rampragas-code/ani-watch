import useInfiniteAnime from "../hooks/useInfiniteAnime";
import AnimeCard from "../components/AnimeCard";
import SkeletonCard from "../components/SkeletonCard";

export default function Home() {
  const { anime, loading, loadMore } = useInfiniteAnime();

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-6 p-6">
        {anime.map((a) => (
          <AnimeCard key={a.mal_id} anime={a} />
        ))}
        {loading &&
          Array(10)
            .fill(0)
            .map((_, i) => <SkeletonCard key={i} />)}
      </div>

      <button onClick={loadMore} className="mx-auto block mb-20">
        Load More
      </button>
    </>
  );
}
