import MovieCard from "./MovieCard";

const MovieList = ({movies,addFavorite}) => {

  return (

    <div className="movies-section">

      {
        movies.slice(0,10).map(movie => (

          <MovieCard
            key={movie.imdbID}
            movie={movie}
            addFavorite={addFavorite}
          />

        ))
      }

    </div>
  );
};

export default MovieList;