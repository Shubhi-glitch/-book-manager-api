# Book manager API

A REST API to list, add, update and delete books. Express and MongoDB, with a simple page to use it.

## API

| Method | Path | Does |
|---|---|---|
| GET | `/api/books` | List all books |
| POST | `/api/books` | Add a book |
| PUT | `/api/books/:id` | Update a book |
| DELETE | `/api/books/:id` | Delete a book |

A book has a `title`, `author`, `genre` and `publishedYear`.

## Run it

Needs Node.js, and MongoDB running locally or `MONGO_URI` set.

```bash
git clone https://github.com/Shubhi-glitch/-book-manager-api.git ./book-manager-api
cd book-manager-api
npm install
npm start
```

The API runs on http://localhost:5000. Open `index.html` to use the page.

## Tests

```bash
npm test
```

Unit, database and API tests with Jest. They use a temporary in-memory MongoDB, which is downloaded on the first run.
