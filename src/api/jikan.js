import axios from "axios";

const BASE = "https://api.jikan.moe/v4";


// Fetch top anime (by popularity or rating)
export const fetchTopAnime = async (limit = 10) => {
  try {
    const res = await axios.get(`${BASE}/top/anime`, {
      params: { limit },
    });
    return res.data.data; // Returns array of anime objects
  } catch (error) {
    console.error("Error fetching top anime:", error);
    return [];
  }
};

// Search anime by query
export const fetchAnimeBySearch = async (query, limit = 20) => {
  try {
    const res = await axios.get(`${BASE}/anime`, {
      params: { q: query, limit },
    });
    return res.data.data;
  } catch (error) {
    console.error("Error searching anime:", error);
    return [];
  }
};

// Fetch anime details by MAL ID   done
export const getAnimeById = async (id) => {
  try {
    const res = await axios.get(`${BASE}/anime/${id}/full`);
    return res.data.data;
  } catch (error) {
    console.error("Error fetching anime details:", error);
    return null;
  }
};

// Fetch upcoming anime
export const fetchUpcomingAnime = async (limit = 10) => {
  try {
    const res = await axios.get(`${BASE}/seasons/upcoming`, {
      params: { limit },
    });
    return res.data.data;
  } catch (error) {
    console.error("Error fetching upcoming anime:", error);
    return [];
  }
};

// Fetch anime by genre
export const fetchAnimeByGenre = async (genreId, limit = 10) => {
  try {
    const res = await axios.get(`${BASE}/anime`, {
      params: { genres: genreId, limit },
    });
    return res.data.data;
  } catch (error) {
    console.error("Error fetching anime by genre:", error);
    return [];
  }
};







export const getTopAnime = (page = 1) =>
  fetch(`${BASE}/top/anime?page=${page}`).then(r => r.json());

// export const getAnimeById = (id) =>
//   fetch(`${BASE}/anime/${id}/full`).then(r => r.json());

export const searchAnime = (q) =>
  fetch(`${BASE}/anime?q=${q}&limit=6`).then(r => r.json());
