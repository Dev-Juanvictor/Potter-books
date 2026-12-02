import { useRef, useState } from 'react';
import BookList from './components/BookList/BookList.jsx';
import BookDetails from './components/BookDetails/BookDetails.jsx';
import './App.css';

const API_URL = 'https://potterapi-fedeperin.vercel.app/en/books';

function App() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);
  const [filter, setFilter] = useState('');
  const detailsRef = useRef(null);

  // A consulta acontece somente quando o usuário clica em "Buscar Livros".
  async function buscarLivros() {
    setLoading(true);
    setError('');
    setSearched(true);
    setSelectedBook(null);
    setFilter('');

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`Falha ao consultar a API (erro ${response.status}). Tente novamente.`);
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error('A API retornou os dados em um formato inesperado.');
      }

      setBooks(data);
    } catch (err) {
      // fetch lança TypeError quando não há conexão ou o servidor não responde.
      const message =
        err instanceof TypeError
          ? 'Não foi possível conectar à API. Verifique sua conexão com a internet e tente novamente.'
          : err.message || 'Ocorreu um erro inesperado.';
      setError(message);
      setBooks([]);
    } finally {
      setLoading(false);
    }
  }

  function handleSelectBook(book) {
    setSelectedBook(book);

    // Em telas estreitas o card fica abaixo da lista: rolamos até ele.
    if (window.innerWidth <= 820) {
      detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleClearSelection() {
    setSelectedBook(null);
  }

  // Desafio complementar: filtrar os livros carregados pelo título.
  const filteredBooks = books.filter((book) =>
    (book.title ?? '').toLowerCase().includes(filter.trim().toLowerCase())
  );

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Catálogo de Livros — Harry Potter</h1>
        <button type="button" className="search-button" onClick={buscarLivros} disabled={loading}>
          {loading ? 'Buscando...' : 'Buscar Livros'}
        </button>
      </header>

      <section className="feedback" aria-live="polite">
        {loading && <p className="feedback-loading">Carregando livros...</p>}
        {error && <p className="feedback-error">{error}</p>}
      </section>

      <main className="content">
        <section className="panel list-panel">
          <h2 className="panel-title">Livros</h2>

          {!searched && (
            <p className="panel-hint">Clique em "Buscar Livros" para carregar a lista.</p>
          )}

          {searched && !loading && !error && books.length === 0 && (
            <p className="panel-hint">Nenhum livro foi encontrado na API.</p>
          )}

          {books.length > 0 && (
            <>
              <input
                type="search"
                className="filter-input"
                placeholder="Filtrar pelo título..."
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
              />
              {filteredBooks.length > 0 ? (
                <BookList
                  books={filteredBooks}
                  selectedBook={selectedBook}
                  onSelectBook={handleSelectBook}
                />
              ) : (
                <p className="panel-hint">Nenhum livro corresponde ao filtro.</p>
              )}
            </>
          )}
        </section>

        <section className="panel details-panel" ref={detailsRef}>
          <BookDetails
            key={selectedBook?.number ?? 'empty'}
            book={selectedBook}
            onClearSelection={handleClearSelection}
          />
        </section>
      </main>
    </div>
  );
}

export default App;
