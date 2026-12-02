import { useState } from 'react';
import { getYear } from '../../utils/getYear.js';
import './BookDetails.css';

// Card com os detalhes do livro selecionado, recebido por props.
function BookDetails({ book, onClearSelection }) {
  const [coverError, setCoverError] = useState(false);

  if (!book) {
    return (
      <p className="details-placeholder">Selecione um livro para visualizar os detalhes.</p>
    );
  }

  const title = book.title ?? 'Título indisponível';
  const hasCover = Boolean(book.cover) && !coverError;

  return (
    <article className="book-card">
      <div className="book-card-cover">
        {hasCover ? (
          <img
            src={book.cover}
            alt={`Capa do livro ${title}`}
            onError={() => setCoverError(true)}
          />
        ) : (
          <div className="cover-fallback" role="img" aria-label="Capa indisponível">
            <span>📖</span>
            <p>Capa indisponível</p>
          </div>
        )}
      </div>

      <div className="book-card-info">
        <h2 className="book-card-title">{title}</h2>
        <p className="book-card-meta">
          <span>Ano de publicação: {getYear(book.releaseDate)}</span>
          <span>Número de páginas: {book.pages ?? 'não informado'}</span>
        </p>
        <p className="book-card-description">
          {book.description || 'Descrição não disponível para este livro.'}
        </p>
        <button type="button" className="clear-button" onClick={onClearSelection}>
          Limpar seleção
        </button>
      </div>
    </article>
  );
}

export default BookDetails;
