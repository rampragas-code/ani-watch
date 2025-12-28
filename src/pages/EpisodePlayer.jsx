import { useParams } from "react-router-dom";

export default function EpisodePlayer() {
  const { id, ep } = useParams();

  return (
    <div className="p-6">
      <div className="h-[70vh] bg-black flex items-center justify-center rounded">
        Episode {ep} – Anime {id}
      </div>
    </div>
  );
}
