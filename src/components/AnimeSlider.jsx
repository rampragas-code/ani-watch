import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import AnimeCard from "./AnimeCard";

export default function AnimeSlider({ animeList, title }) {
  if (!animeList || animeList.length === 0) return null;

  return (
    <div className="mb-8">
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      <Swiper
        spaceBetween={10}
        slidesPerView={2}
        breakpoints={{
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 5 },
        }}>
        {animeList.map((anime) => (
          <SwiperSlide key={anime.mal_id}>
            <AnimeCard anime={anime} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
