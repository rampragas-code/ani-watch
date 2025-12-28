

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AnimeDetail from "./pages/AnimeDetail";
import EpisodePlayer from "./pages/EpisodePlayer";
import MobileNav from "./components/MobileNav";
import SearchBar from "./components/SearchBar";

export default function App() {
  return (
    <BrowserRouter>
      {/* Top search */}
      <div className="p-4 sticky top-0 bg-black z-50">
        <SearchBar />
      </div>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/anime/:id" element={<AnimeDetail />} />
        <Route path="/anime/:id/episode/:ep" element={<EpisodePlayer />} />
      </Routes>

      {/* Mobile Navigation */}
      <MobileNav />
    </BrowserRouter>
  );
}
