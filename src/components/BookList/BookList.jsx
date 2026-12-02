import BookItem from '../BookItem/BookItem.jsx';
import './BookList.css';

// Recebe a coleção de livros e a função de seleção por props.
function BookList({ books, selectedBook, onSelectBook }) {
  return (
    <ul className="book-list">
      {books.map((book) => (
        // "number" é o identificador único de cada livro na API.
        <li key={book.number}>
          <BookItem
            book={book}
            isSelected={selectedBook?.number === book.number}
            onSelect={onSelectBook}
          />
        </li>
      ))}
    </ul>
  );
}

export default BookList;
