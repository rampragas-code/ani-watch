import { useState } from "react";
import { searchAnime } from "../api/jikan";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  // 🔍 Search function (used by both typing & submit)
  const search = async (q) => {
    if (!q.trim()) {
      setResults([]);
      return;
    }

    try {
      const res = await searchAnime(q);
      setResults(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  // ⌨️ Live search while typing
  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    search(value);
  };

  // 🧠 Search on Enter / Button
  const handleSubmit = (e) => {
    e.preventDefault();
    search(query);
  };

  return (
    <div className="relative w-full">
      <form onSubmit={handleSubmit} className="flex">
        <input
          value={query}
          onChange={handleChange}
          placeholder="Search anime..."
          className="w-full p-3 rounded-l bg-gray-800 text-white outline-none"
        />

        <button
          type="submit"
          className="bg-red-500 px-4 rounded-r hover:bg-red-600 text-white">
          Search
        </button>
      </form>

      {/* 🔽 Dropdown results */}
      {results.length > 0 && (
        <div className="absolute bg-black w-full z-50 mt-1 rounded shadow-lg max-h-80 overflow-y-auto">
          {results.map((a) => (
            <div
              key={a.mal_id}
              onClick={() => {
                navigate(`/anime/${a.mal_id}`);
                setResults([]);
                setQuery("");
              }}
              className="p-2 hover:bg-gray-700 cursor-pointer">
              {a.title}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// import { useState } from "react";
// import { searchAnime } from "../api/jikan";
// import { useNavigate } from "react-router-dom";

// export default function SearchBar() {
//   const [results, setResults] = useState([]);
//   const navigate = useNavigate();

//   const search = async (q) => {
//     if (!q) return setResults([]);
//     const d = await searchAnime(q);
//     setResults(d.data);
//   };

//   return (
//     <div className="relative">
//       <input
//         onChange={(e) => search(e.target.value)}
//         placeholder="Search anime..."
//         className="w-full p-3 rounded bg-gray-800"
//       />

//       <div className="absolute bg-black w-full">
//         {results.map((a) => (
//           <div
//             key={a.mal_id}
//             onClick={() => navigate(`/anime/${a.mal_id}`)}
//             className="p-2 hover:bg-gray-700 cursor-pointer">
//             {a.title}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
