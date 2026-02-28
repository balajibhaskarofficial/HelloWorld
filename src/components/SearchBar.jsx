import { useRef, useEffect } from 'react'

function SearchBar({ onSearch, onQueryChange, query }) {
  const inputRef = useRef(null)

  const handleInputChange = (e) => {
    const newQuery = e.target.value
    if (onQueryChange) {
      onQueryChange(newQuery)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      if (onSearch) {
        onSearch()
      }
    }
  }

  const handleFocus = () => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }

  // Focus management
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [])

  return (
    <div className="search-bar-container">
      <input
        ref={inputRef}
        type="text"
        className="search-input"
        placeholder="Search Google or type a URL"
        value={query || ''}
        onChange={handleInputChange}
        onKeyPress={handleKeyPress}
        onClick={handleFocus}
      />
    </div>
  )
}

export default SearchBar