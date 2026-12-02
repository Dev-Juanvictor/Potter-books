// A API devolve releaseDate no formato "Jun 26, 1997".
// Extraímos o ano procurando os quatro dígitos, o que funciona em qualquer navegador.
export function getYear(releaseDate) {
  if (!releaseDate) {
    return 'Ano desconhecido';
  }
  const match = String(releaseDate).match(/\d{4}/);
  return match ? match[0] : 'Ano desconhecido';
}
