import React from 'react'
import searchIcon from './../../assets/Icons/search.svg'

export const SearchBar = ({search, setSearch}) => {
  return (
    <div className="search">
            <input
              type="text"
              placeholder="Buscar productos..."
              className="search-input"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="search-btn"><img src={searchIcon} alt="" /></button>
          </div>
  )
}
