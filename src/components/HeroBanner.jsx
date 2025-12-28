import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore from "swiper";
import { Navigation, Autoplay } from "swiper/modules";
SwiperCore.use([Navigation, Autoplay]);
import "swiper/css";
import "swiper/css/navigation";

import { useNavigate } from "react-router-dom";

export default function HeroBanner({ animeList }) {
  if (!animeList || animeList.length === 0) return null;

  const navigate = useNavigate();

  return (
    <div className="my-6">
      <Swiper
        navigation
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop
        slidesPerView={1}
      >
        {animeList.map((anime) => (
          <SwiperSlide key={anime.mal_id}>
            <div onClick={() => navigate(`/anime/${anime.mal_id}`)}    
            className="relative">
              <img
                src={anime.images.jpg.large_image_url}
                alt={anime.title}
                className="w-full h-112.5 md:h-137.5 object-cover rounded-lg"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black to-transparent p-6">
                <h2 className="text-white text-2xl md:text-4xl font-bold">{anime.title}</h2>
                <p className="hidden md:block mt-2 text-gray-200">
                  {anime.synopsis?.substring(0, 150)}...
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
