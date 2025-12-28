import { useNavigate } from "react-router-dom";

export default function AnimeCard({ anime }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/anime/${anime.mal_id}`)}
      className="group cursor-pointer relative rounded-xl overflow-hidden">
      {/* Anime Image */}
      <img
        src={anime.images.jpg.image_url}
        alt={anime.title}
        className="h-72 w-full object-cover transition-transform duration-300 group-hover:scale-110"
      />

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
        <h3 className="text-sm font-semibold line-clamp-2">{anime.title}</h3>

        <div className="text-xs text-gray-300 mt-1">
          ⭐ {anime.score || "N/A"} • {anime.year || "—"}
        </div>

        {/* Badge */}
        <span className="mt-2 inline-block w-fit bg-yellow-400 text-black text-xs px-2 py-1 rounded">
          Watch Now
        </span>
      </div>
    </div>
  );
}
