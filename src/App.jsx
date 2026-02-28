import { useState } from 'react'
import './styles/main.css'
import Logo from './components/Logo'
import SearchBar from './components/SearchBar'
import SearchButton from './components/SearchButton'
import { submitSearch } from './utils/searchHandler'

function App() {
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = () => {
    submitSearch(searchQuery)
  }

  const handleQueryChange = (query) => {
    setSearchQuery(query)
  }

  return (
    <div className="app">
      <div className="container">
        <Logo />
        <div className="search-container">
          <SearchBar 
            onSearch={handleSearch} 
            onQueryChange={handleQueryChange}
            query={searchQuery}
          />
          <div className="button-container">
            <SearchButton onClick={handleSearch} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
