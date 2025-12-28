import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getAnimeById } from "../api/jikan";

export default function AnimeDetail() {
  const { id } = useParams();
  const [anime, setAnime] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnime = async () => {
      try {
        setLoading(true);

        const data = await getAnimeById(Number(id)); // ✅ API already returns data
        setAnime(data);
      } catch (error) {
        console.error("Failed to load anime:", error);
        setAnime(null);
      } finally {
        setLoading(false); // ✅ ALWAYS stops loading
      }
    };

    fetchAnime();
  }, [id]);

  if (loading) {
    return <div className="p-6">Loading anime details...</div>;
  }

  if (!anime) {
    return <div className="p-6">Anime not found</div>;
  }

  const episodeCount = anime.episodes ?? 12;

  return (
    <div className="pb-20">
      {/* Banner */}
      <div className="relative h-75 w-full">
        <img
          src={anime?.images?.jpg?.large_image_url}
          alt={anime?.title}
          className="w-full h-full object-cover blur-sm"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 -mt-40 relative z-10">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Poster */}
          <img
            src={anime?.images?.jpg?.image_url}
            alt={anime?.title}
            className="w-48 rounded-xl shadow-lg"
          />

          {/* Info */}
          <div>
            <h1 className="text-3xl font-bold">{anime.title}</h1>

            <div className="flex gap-3 text-sm text-gray-300 mt-2">
              <span>⭐ {anime.score ?? "N/A"}</span>
              <span>{anime.year ?? "—"}</span>
              <span>{episodeCount} eps</span>
              <span>{anime.status}</span>
            </div>

            <p className="mt-4 text-gray-200 leading-relaxed max-w-3xl">
              {anime.synopsis}
            </p>

            <Link
              to={`/anime/${id}/episode/1`}
              className="inline-block mt-6 bg-yellow-400 text-black px-6 py-3 rounded font-semibold hover:bg-yellow-300 transition">
              ▶ Watch Episode 1
            </Link>
          </div>
        </div>

        {/* Episodes */}
        <div className="mt-10">
          <h2 className="text-xl font-semibold mb-4">Episodes</h2>

          <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
            {Array.from({ length: episodeCount }).map((_, i) => (
              <Link
                key={`ep-${i + 1}`}
                to={`/anime/${id}/episode/${i + 1}`}
                className="bg-gray-800 hover:bg-gray-700 text-center py-2 rounded text-sm">
                EP {i + 1}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
