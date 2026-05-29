const SearchBox = ({search,setSearch,handleSearch}) => {

  return (

    <div className="search-box">

      <input
        type="text"
        placeholder="Search"
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
      />

      <button onClick={handleSearch}>
        Search
      </button>

    </div>
  );
};

export default SearchBox;