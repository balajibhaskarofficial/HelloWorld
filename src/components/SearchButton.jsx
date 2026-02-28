function SearchButton({ onClick }) {
  return (
    <button 
      className="search-button"
      onClick={onClick}
      type="button"
    >
      Google Search
    </button>
  )
}

export default SearchButton