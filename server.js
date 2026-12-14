const express = require("express");
const app = express();
const PORT = 3000;

// Middleware: parse incoming JSON request bodies
app.use(express.json());

// Middleware: simple request logger
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// In-memory "database"
let books = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho" },
  { id: 2, title: "Wings of Fire", author: "A.P.J. Abdul Kalam" },
];
let nextId = 3;

// Validate title/author in request body
function validateBook(body, requireAll) {
  const { title, author } = body || {};
  if (requireAll && (!title || !author))
    return 'Both "title" and "author" are required';
  if (title !== undefined && (typeof title !== "string" || !title.trim()))
    return '"title" must be a non-empty string';
  if (author !== undefined && (typeof author !== "string" || !author.trim()))
    return '"author" must be a non-empty string';
  return null;
}

// GET /books - list all books
app.get("/books", (req, res) => {
  res.status(200).json(books);
});

// GET /books/:id - get one book (bonus)
app.get("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === parseInt(req.params.id, 10));
  if (!book) return res.status(404).json({ error: "Book not found" });
  res.status(200).json(book);
});

// POST /books - add a new book
app.post("/books", (req, res) => {
  const error = validateBook(req.body, true);
  if (error) return res.status(400).json({ error });

  const book = {
    id: nextId++,
    title: req.body.title.trim(),
    author: req.body.author.trim(),
  };
  books.push(book);
  res.status(201).json(book);
});

// PUT /books/:id - update a book
app.put("/books/:id", (req, res) => {
  const book = books.find((b) => b.id === parseInt(req.params.id, 10));
  if (!book) return res.status(404).json({ error: "Book not found" });

  const error = validateBook(req.body, false);
  if (error) return res.status(400).json({ error });

  if (req.body.title !== undefined) book.title = req.body.title.trim();
  if (req.body.author !== undefined) book.author = req.body.author.trim();
  res.status(200).json(book);
});

// DELETE /books/:id - remove a book
app.delete("/books/:id", (req, res) => {
  const index = books.findIndex((b) => b.id === parseInt(req.params.id, 10));
  if (index === -1) return res.status(404).json({ error: "Book not found" });

  const [removed] = books.splice(index, 1);
  res.status(200).json({ message: "Book deleted", book: removed });
});

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Error-handling middleware (e.g. malformed JSON)
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid JSON in request body" });
  }
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`),
);
