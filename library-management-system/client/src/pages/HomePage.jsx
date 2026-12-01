
import { useCallback, useEffect, useState } from 'react';

import api from '../services/api';
import SearchBar from '../components/SearchBar';
import GenreFilter from '../components/GenreFilter';
import BookGrid from '../components/BookGrid';

function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [genres, setGenres] = useState([]);
  const [genreError, setGenreError] = useState('');

  const handleSearch = useCallback((value) => {
    setSearch(value);
  }, []);

  useEffect(() => {
    async function fetchGenres() {
      try {
        const response = await api.get('/genres');

        const result = response.data;

        setGenres(
          Array.isArray(result)
            ? result
            : result.data || result.genres || []
        );
      } catch (err) {
        setGenreError('Unable to load genres.');
      }
    }

    fetchGenres();
  }, []);

  return (
    <main className="container">
      <header className="catalog-header">
        <h1>Library Catalog</h1>

        <p>
          Discover and explore books available in our library.
        </p>
      </header>

      <section className="filters">
        <SearchBar onSearch={handleSearch} />

        <GenreFilter
          genres={genres}
          selectedGenre={genreId}
          onGenreChange={setGenreId}
        />
      </section>

      {genreError && (
        <p className="error-message">{genreError}</p>
      )}

      <BookGrid
        genreId={genreId}
        search={search}
      />
    </main>
  );
}

export default HomePage;
