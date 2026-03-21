import React from 'react'
import search from './../../assets/Icons/search.svg'

export const SearchBar = () => {
  return (
    <div className="search">
            <input
              type="text"
              placeholder="Buscar productos..."
              className="search-input"
            />
            <button className="search-btn"><img src={search} alt="" /></button>
          </div>
  )
}
