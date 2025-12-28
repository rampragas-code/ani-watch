const BASE = "https://api.jikan.moe/v4";

export const getTopAnime = (page = 1) =>
  fetch(`${BASE}/top/anime?page=${page}`).then(r => r.json());

export const getAnimeById = (id) =>
  fetch(`${BASE}/anime/${id}/full`).then(r => r.json());

export const searchAnime = (q) =>
  fetch(`${BASE}/anime?q=${q}&limit=6`).then(r => r.json());
