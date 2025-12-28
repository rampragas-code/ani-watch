import { useState } from "react";
import { searchAnime } from "../api/jikan";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  const search = async (q) => {
    if (!q) return setResults([]);
    const d = await searchAnime(q);
    setResults(d.data);
  };

  return (
    <div className="relative">
      <input
        onChange={(e) => search(e.target.value)}
        placeholder="Search anime..."
        className="w-full p-3 rounded bg-gray-800"
      />

      <div className="absolute bg-black w-full">
        {results.map((a) => (
          <div
            key={a.mal_id}
            onClick={() => navigate(`/anime/${a.mal_id}`)}
            className="p-2 hover:bg-gray-700 cursor-pointer">
            {a.title}
          </div>
        ))}
      </div>
    </div>
  );
}
