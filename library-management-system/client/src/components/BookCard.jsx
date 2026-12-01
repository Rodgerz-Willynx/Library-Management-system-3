
import { Link } from 'react-router-dom';

function BookCard({ book }) {
  return (
    <div className="book-card">
      <div className="book-cover">
        <span>📚</span>
      </div>

      <div className="book-info">
        <h3>{book.title}</h3>

        <p>
          Author: {book.author}
        </p>

        <p>
          Genre: {book.genre?.name || 'Uncategorized'}
        </p>

        <Link to={`/books/${book.id}`} className="details-link">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default BookCard;
