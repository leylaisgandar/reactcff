const MovieCard = ({movie,addFavorite}) => {

  return (

    <div className="movie-card">

      <img src={movie.Poster} alt="" />

      <div className="movie-info">

        <h2>{movie.Title}</h2>

        <h3>Year: {movie.Year}</h3>

        <button
          onClick={()=>addFavorite(movie)}
        >
          + Favorite
        </button>

      </div>

    </div>
  );
};

export default MovieCard;