const API_KEY = "e42e9906";

export const fetchMovies = async (search = "batman") => {

  const res = await fetch(
    `https://www.omdbapi.com/?s=${search}&apikey=${API_KEY}`
  );

  const data = await res.json();

  return data.Search || [];
};