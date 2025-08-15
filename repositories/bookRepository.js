import Book from "../models/bookModel.js";

class BookRepository {
  async getBooks() {
    const books = await Book.find();
    return books;
  }

  async getBookById(book_id) {
    const book_found = await Book.findById(book_id);
    return book_found;
  }

  async createBook({ title, isbn, description, author }) {
    const new_book = new Book({ title, isbn, description, author });
    await new_book.save();
    return new_book;
  }

  async updateBookById(book_id, { title, isbn, description, author }) {
    const book = await Book.findByIdAndUpdate(
      book_id,
      { title, isbn, description, author },
      {
        new: true,
      }
    );
    return book;
  }

  async deleteBookById(book_id) {
    await Book.findByIdAndDelete(book_id);
  }
}

const bookRepository = new BookRepository();

export default bookRepository;
