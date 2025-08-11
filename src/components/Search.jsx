import React from 'react';
import search from '../assets/search.svg'

function Search ({searchTerm, setSearchTerm}){
  return (
    <div className='search'>
     <div>

        <img src={search} alt="search" />
        <input type="text" 
        placeholder='Search Through Thousand Of Movies'
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        />


     </div>
    </div>
  );
}

export default Search;