import { useNavigate } from "react-router-dom";

const Favorites = ({
  favorites,
  listName,
  setListName
}) => {

  const navigate = useNavigate();

  const createList = () => {

    if(listName.trim() === ""){
      alert("Write list name");
      return;
    }

    localStorage.setItem(
      "favoriteList",
      JSON.stringify(favorites)
    );

    localStorage.setItem(
      "listName",
      listName
    );

    alert("List created!");
  };

  return (

    <div className="favorite-section">

      <div>

        {
          favorites.map(movie => (

            <div
              key={movie.imdbID}
              className="favorite-item"
            >
              {movie.Title}
            </div>

          ))
        }

      </div>

      <input
        type="text"
        value={listName}
        onChange={(e)=>setListName(e.target.value)}
      />

      <button
        className={
          favorites.length > 0
          ? "active-btn"
          : "disabled-btn"
        }
        disabled={favorites.length === 0}
        onClick={createList}
      >
        Add To Favorite List
      </button>

      <button
        className="look-btn"
        onClick={()=>navigate("/list")}
      >
        Look At Favorite List
      </button>

    </div>
  );
};

export default Favorites;