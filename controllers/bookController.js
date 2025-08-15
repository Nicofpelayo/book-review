import bookService from "../services/bookService.js";

class BookController {
  async getBooks(req, res) {
    try {
      const books = await bookService.getBooks();
      res.json(books);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
  async getBookById(req, res) {
    try {
      const book = await bookService.getBookById(req.params.id);
      res.json(book);
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  }
  async createBook(req, res) {
    try {
      const book = await bookService.createBook(req.body);
      res.status(201).json(book);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }
  async updateBook(req, res) {
    try {
      const book = await bookService.updateBook(req.params.id, req.body);
      res.json(book);
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  }
  async deleteBook(req, res) {
    try {
      await bookService.deleteBook(req.params.id);
      res.json({ message: "Book deleted" });
    } catch (error) {
      res.status(404).json({ message: error.message });
    }
  }
}

const bookController = new BookController();

export default bookController;
