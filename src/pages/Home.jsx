import { useEffect, useState } from "react";
import SearchBox from "../components/SearchBox";
import MovieList from "../components/MovieList";
import Favorites from "../components/Favorites";

const Home = () => {

  const [movies,setMovies] = useState([]);
  const [search,setSearch] = useState("");
  const [favorites,setFavorites] = useState([]);
  const [listName,setListName] = useState("");

  useEffect(()=>{

    getMovies();

  },[]);

  const getMovies = (text = "lord") => {

    fetch(`https://www.omdbapi.com/?apikey=e42e9906&s=${text}`)

      .then(response => response.json())

      .then(data => {

        setMovies(data.Search || []);

      });

  };

  const handleSearch = () => {

    getMovies(search);
  };

  const addFavorite = (movie) => {

    const exist = favorites.find(
      item => item.imdbID === movie.imdbID
    );

    if(exist) return;

    setFavorites([...favorites,movie]);
  };

  return (

    <div>

      <h1 className="title">
        Movie
      </h1>

      <SearchBox
        search={search}
        setSearch={setSearch}
        handleSearch={handleSearch}
      />

      <div className="container">

        <MovieList
          movies={movies}
          addFavorite={addFavorite}
        />

        <Favorites
          favorites={favorites}
          listName={listName}
          setListName={setListName}
        />

      </div>

    </div>
  );
};

export default Home;