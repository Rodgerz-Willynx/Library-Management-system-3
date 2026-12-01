
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api';

function BookDetail() {
  const { id } = useParams();

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBook() {
      try {
        setLoading(true);
        setError('');

        const response = await api.get(`/books/${id}`, {
          signal: controller.signal,
        });

        setBook(response.data);
      } catch (err) {
        if (err.code === 'ERR_CANCELED') return;

        setError(
          err.response?.status === 404
            ? 'Book not found.'
            : 'Unable to load book details.'
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBook();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return <p className="status-message">Loading book details...</p>;
  }

  if (error) {
    return (
      <main className="container">
        <p className="error-message">{error}</p>
        <Link to="/">Back to Catalog</Link>
      </main>
    );
  }

  if (!book) return null;

  return (
    <main className="container detail-page">
      <Link to="/" className="back-link">
        ← Back to Catalog
      </Link>

      <div className="detail-card">
        <div className="detail-cover">
          📚
        </div>

        <div className="detail-info">
          <h1>{book.title}</h1>

          <p><strong>Author:</strong> {book.author}</p>

          <p>
            <strong>Genre:</strong>{' '}
            {book.genre?.name || 'Uncategorized'}
          </p>

          {book.isbn && (
            <p><strong>ISBN:</strong> {book.isbn}</p>
          )}

          {book.publishedYear && (
            <p>
              <strong>Published:</strong> {book.publishedYear}
            </p>
          )}

          <h3>Book Description</h3>

          <p>
            {book.description || 'No description available.'}
          </p>
        </div>
      </div>
    </main>
  );
}

export default BookDetail;
