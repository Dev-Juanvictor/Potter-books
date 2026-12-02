import { getYear } from '../../utils/getYear.js';
import './BookItem.css';

// Item da lista: mostra somente o título e o ano de publicação.
function BookItem({ book, isSelected, onSelect }) {
  return (
    <button
      type="button"
      className={`book-item ${isSelected ? 'book-item--selected' : ''}`}
      onClick={() => onSelect(book)}
      aria-pressed={isSelected}
    >
      <strong className="book-item-title">{book.title ?? 'Título indisponível'}</strong>
      <span className="book-item-year">{getYear(book.releaseDate)}</span>
    </button>
  );
}

export default BookItem;
