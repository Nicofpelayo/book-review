import bookRepo from "../repositories/bookRepository.js";

class BookService {
  async getBooks() {
    return await bookRepo.getBooks();
  }
  async getBookById(bookId) {
    return await bookRepo.getBookById(bookId);
  }
  async createBook(bookData) {
    if (!bookData?.title || !bookData?.isbn) {
      throw new Error("Title and ISBN are required");
    }
    return await bookRepo.createBook(bookData);
  }
  async updateBook(bookId, bookData) {
    if (!bookData?.title === "" || !bookData?.isbn === "") {
      throw new Error("Title and ISBN are required");
    }
    return await bookRepo.updateBookById(bookId, bookData);
  }
  async deleteBook(bookId) {
    // Delete all reviews in book first

    return await bookRepo.deleteBookById(bookId);
  }
}

const bookService = new BookService();
export default bookService;
