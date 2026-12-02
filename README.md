# Catálogo de Livros — Harry Potter

Aplicação React que consome a [PotterAPI](https://github.com/fedeperin/potterapi) para listar os livros da saga Harry Potter e exibir os detalhes de cada um. Foi desenvolvida como atividade avaliativa (AV2 — Lista de Exercícios 2) da disciplina **Frontend Frameworks**.

Ao clicar em **Buscar Livros**, a aplicação faz uma requisição GET à API e mostra a lista com o título e o ano de publicação de cada livro. Ao selecionar um livro, um card exibe a capa, o título, o ano, a descrição e o número de páginas.

## Funcionalidades

- Consulta à API somente após o clique no botão **Buscar Livros**, sem busca automática
- Mensagem **Carregando livros...** durante a consulta, com o botão desabilitado para evitar chamadas repetidas
- Mensagens de erro compreensíveis para falha de rede e para respostas HTTP de erro
- Lista gerada dinamicamente com `map()`, com título e ano de cada livro
- Card de detalhes com capa, título, ano, descrição e número de páginas
- Alternativa visual quando o livro não tem capa ou quando a imagem não carrega
- Layout responsivo para telas estreitas

### Desafio complementar

- Campo para filtrar os livros carregados pelo título
- Botão **Limpar seleção**
- Animação discreta ao abrir o card
- Mensagem específica para lista vazia

## Tecnologias utilizadas

- [React 18](https://react.dev/) (componentes, props, `useState`)
- JavaScript (ES6+) e JSX
- CSS
- Fetch API (`fetch`, `response.ok`, `response.json()`)
- [Vite](https://vitejs.dev/)

## API utilizada

- Documentação: https://github.com/fedeperin/potterapi
- Endpoint: `GET https://potterapi-fedeperin.vercel.app/en/books`
- Campos utilizados: `number` (usado como `key`), `title`, `releaseDate`, `description`, `pages` e `cover`

O campo `releaseDate` chega no formato `"Jun 26, 1997"`. O ano é extraído pela função `getYear` (`src/utils/getYear.js`).

## Estrutura do projeto

```
potter-books/
├── public/
├── src/
│   ├── components/
│   │   ├── BookList/
│   │   │   ├── BookList.jsx       # Lista renderizada com map()
│   │   │   └── BookList.css
│   │   ├── BookItem/
│   │   │   ├── BookItem.jsx       # Item clicável: título e ano
│   │   │   └── BookItem.css
│   │   └── BookDetails/
│   │       ├── BookDetails.jsx    # Card com capa e detalhes
│   │       └── BookDetails.css
│   ├── utils/
│   │   └── getYear.js             # Extrai o ano de releaseDate
│   ├── App.jsx                    # Estados, consulta à API e integração
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Pré-requisitos

- [Node.js](https://nodejs.org/) versão 18 ou superior
- npm (instalado junto com o Node.js)
- Conexão com a internet (para consultar a API)

## Como executar

1. Clone o repositório:

```bash
git clone https://github.com/Dev-Juanvictor/potter-books.git
cd potter-books
```

2. Instale as dependências:

```bash
npm install
```

3. Inicie a aplicação:

```bash
npm run dev
```

4. Abra no navegador o endereço exibido no terminal (normalmente `http://localhost:5173`).

## Estudante

**Nome completo:** NOME COMPLETO AQUI
