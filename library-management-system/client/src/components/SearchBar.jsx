
import { useEffect, useState } from 'react';

function SearchBar({ onSearch }) {
  const [search, setSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(search.trim());
    }, 500);

    // Cleanup previous timeout
    return () => clearTimeout(timer);
  }, [search, onSearch]);

  return (
    <input
      type="search"
      placeholder="Search books by title or author..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="search-input"
    />
  );
}

export default SearchBar;
