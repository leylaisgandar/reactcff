import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ListPage = () => {

  const navigate = useNavigate();

  const [movies,setMovies] = useState([]);
  const [title,setTitle] = useState("");

  useEffect(()=>{

    const savedMovies = JSON.parse(
      localStorage.getItem("favoriteList")
    ) || [];

    const savedTitle =
      localStorage.getItem("listName");

    setMovies(savedMovies);
    setTitle(savedTitle);

  },[]);

  const deleteMovie = (id) => {

    const updated = movies.filter(
      movie => movie.imdbID !== id
    );

    setMovies(updated);

    localStorage.setItem(
      "favoriteList",
      JSON.stringify(updated)
    );
  };

  return (

    <div className="modal-page">

      <div className="modal-content">

        <button
          className="close-btn"
          onClick={()=>navigate("/")}
        >
          X
        </button>

        <h1>{title}</h1>

        {
          movies.map(movie => (

            <div
              key={movie.imdbID}
              className="modal-movie"
            >

              <h2>{movie.Title}</h2>

              <div>

                <a
                  href={`https://www.imdb.com/title/${movie.imdbID}`}
                  target="_blank"
                  className="imdb-btn"
                >
                  IMDB
                </a>

                <button
                  className="delete-btn"
                  onClick={()=>deleteMovie(movie.imdbID)}
                >
                  Delete
                </button>

              </div>

            </div>

          ))
        }

        <button
          className="back-btn"
          onClick={()=>navigate("/")}
        >
          Movies
        </button>

      </div>

    </div>
  );
};

export default ListPage;