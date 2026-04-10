const express = require("express");
const app = express();
const cors = require('cors');
const db = require('./database');
app.use(express.json());
app.use(cors());

// Create table
db.run(`
CREATE TABLE IF NOT EXISTS books (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT,
  author TEXT,
  genre TEXT,
  year INTEGER,
  description TEXT,
  coverImage TEXT
)`);

db.run('ALTER TABLE books ADD COLUMN description TEXT', (err) => {
  if (err && !err.message.includes('duplicate')) console.error(err);
});
db.run('ALTER TABLE books ADD COLUMN coverImage TEXT', (err) => {
  if (err && !err.message.includes('duplicate')) console.error(err);
});

// GET all books
/**
 * @api {get} /books Get all books
 * @apiName GetBooks
 * @apiGroup Books
 *
 * @apiSuccess {Object[]} books List of books
 * @apiSuccess {Number} books.id Book ID
 * @apiSuccess {String} books.title Book title
 * @apiSuccess {String} books.author Book author
 * @apiSuccess {String} books.genre Book genre
 * @apiSuccess {Number} books.year Year of publication
 * @apiSuccess {String} books.description Book description
 * @apiSuccess {String} books.coverImage Cover image filename
 *
 * @apiSuccessExample {json} Success Response:
 * [
 *   {
 *     "id": 1,
 *     "title": "1984",
 *     "author": "George Orwell",
 *     "genre": "Dystopian",
 *     "year": 1949
 *   }
 * ]
 */
app.get('/books', (req, res) => {
db.all("SELECT * FROM books", [], (err, rows) => {
  if (err) return res.status(500).json(err);
  res.json(rows);
});
});

// GET one book
/**
 * @api {get} /books/:id Get book by ID
 * @apiName GetBookById
 * @apiGroup Books
 *
 * @apiParam {Number} id Book unique ID
 *
 * @apiSuccess {Number} id Book ID
 * @apiSuccess {String} title Book title
 * @apiSuccess {String} author Book author
 *
 * @apiError BookNotFound The book was not found
 */
app.get('/books/:id', (req, res) => {
  db.get("SELECT * FROM books WHERE id=?", [req.params.id], (err, row) => {
    res.json(row);
  });
});

// ADD book
/**
 * @api {post} /books Create a new book
 * @apiName CreateBook
 * @apiGroup Books
 *
 * @apiBody {String} title Book title
 * @apiBody {String} author Book author
 * @apiBody {String} genre Book genre
 * @apiBody {Number} year Year of publication
 * @apiBody {String} description Book description
 * @apiBody {String} coverImage Cover image filename
 *
 * @apiSuccess {Number} id ID of created book
 *
 * @apiSuccessExample {json} Success Response:
 * {
 *   "id": 21
 * }
 */
app.post('/books', (req, res) => {
  const { title, author, genre, year, description, coverImage } = req.body;
  db.run(
    "INSERT INTO books (title, author, genre, year, description, coverImage) VALUES (?,?,?,?,?,?)",
    [title, author, genre, year, description, coverImage],
    function(err) {
      if (err) return res.status(500).json(err);
      res.json({ id: this.lastID });
    }
  );
});

// UPDATE
/**
 * @api {put} /books/:id Update a book
 * @apiName UpdateBook
 * @apiGroup Books
 *
 * @apiParam {Number} id Book unique ID
 *
 * @apiBody {String} title Book title
 * @apiBody {String} author Book author
 * @apiBody {String} genre Book genre
 * @apiBody {Number} year Year of publication
 * @apiBody {String} description Book description
 * @apiBody {String} coverImage Cover image filename
 *
 * @apiSuccess {Number} updated Number of updated rows
 */
app.put('/books/:id', (req, res) => {
  const { title, author, genre, year, description, coverImage } = req.body;
  db.run(
    "UPDATE books SET title=?, author=?, genre=?, year=?, description=?, coverImage=? WHERE id=?",
    [title, author, genre, year, description, coverImage, req.params.id],
    function(err) {
      if (err) return res.status(500).json(err);
      res.json({ updated: this.changes });
    }
  );
});

// DELETE
/**
 * @api {delete} /books/:id Delete a book
 * @apiName DeleteBook
 * @apiGroup Books
 *
 * @apiParam {Number} id Book unique ID
 *
 * @apiSuccess {Number} deleted Number of deleted rows
 *
 * @apiSuccessExample {json} Success Response:
 * {
 *   "deleted": 1
 * }
 */
app.delete('/books/:id', (req, res) => {
  db.run("DELETE FROM books WHERE id=?", [req.params.id]);
  res.send("Deleted");
});


app.listen(3000, () => {
  console.log('Server running on port http://localhost:3000/books');
});