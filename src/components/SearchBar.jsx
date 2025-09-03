 import { FaSearch } from 'react-icons/fa';
 import { useState } from 'react';
const SearchBar = ({callApi}) =>
{
    const [query,setQuery] = useState('');
   return (
    <>
        <input className='search-text' placeholder='Search City' value={query} onChange={(e) => setQuery(e.target.value)}/>
        <button className='search-button'  onClick={() => callApi && callApi(query)}><FaSearch className='search-bar'/></button>
    </>
   );

}

export default SearchBar;