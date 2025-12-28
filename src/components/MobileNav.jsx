import { Home, Search, Play } from "lucide-react";
import { Link } from "react-router-dom";

export default function MobileNav() {
  return (
    <nav className="fixed bottom-0 inset-x-0 bg-black flex justify-around p-3 md:hidden">
      <Link to="/">
        <Home />
      </Link>
      <Link to="/">
        <Search />
      </Link>
      <Link to="/">
        <Play />
      </Link>
    </nav>
  );
}
