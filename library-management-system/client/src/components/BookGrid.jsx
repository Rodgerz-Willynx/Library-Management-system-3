
import { useEffect, useState } from 'react';
import api from '../services/api';
import BookCard from './BookCard';

function BookGrid({ genreId, search }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBooks() {
      try {
        setLoading(true);
        setError('');

        const response = await api.get('/books', {
          params: {
            genreId: genreId || undefined,
            search: search || undefined,
          },
          signal: controller.signal,
        });

        const result = response.data;

        setBooks(
          Array.isArray(result)
            ? result
            : result.data || result.books || []
        );
      } catch (err) {
        if (err.code === 'ERR_CANCELED') return;

        setError(
          err.response?.data?.message ||
          'Unable to load books. Please try again.'
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBooks();

    return () => controller.abort();
  }, [genreId, search]);

  if (loading) {
    return <p className="status-message">Loading books...</p>;
  }

  if (error) {
    return (
      <p className="error-message">
        {error}
      </p>
    );
  }

  if (books.length === 0) {
    return (
      <p className="status-message">
        No books found. Try another search or genre.
      </p>
    );
  }

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookGrid;
