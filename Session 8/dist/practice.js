"use strict";
class Book {
    constructor(id, title, author, year) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
}
class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    getBookById(id) {
        return this.books.find((book) => book.id === id);
    }
    removeBook(id) {
        this.books = this.books.filter((book) => book.id !== id);
    }
    updateBook(id, newBook) {
        const index = this.books.findIndex((book) => book.id === id);
        if (index !== -1) {
            this.books[index] = newBook;
        }
    }
    listBooks() {
        return this.books;
    }
    findBooksByTitleOrAuthor(searchItem) {
        return this.books.filter((book) => {
            var _a, _b;
            return ((_a = book.title) === null || _a === void 0 ? void 0 : _a.toLocaleLowerCase().includes(searchItem.toLocaleLowerCase())) ||
                ((_b = book.author) === null || _b === void 0 ? void 0 : _b.toLocaleLowerCase().includes(searchItem.toLocaleLowerCase()));
        });
    }
    findBooksByYear(year) {
        return this.books.filter((book) => book.year === year);
    }
}
const library = new Library();
const book1 = new Book(1, "The Great Gatsby", "F. Scott Fitzgerald", 1925);
const book2 = new Book(1, "The Great Gatsby", "F. Scott Fitzgerald", 1925);
const book3 = new Book(1, "The Great Gatsby", "F. Scott Fitzgerald", 1925);
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
console.log("List of books in th library", library.listBooks());
console.log("Book with Id 1:", library.getBookById(1));
//cap nhat thong tin sach
const updateBookDTO = {
    title: "Sach 4",
    author: "Le Van A",
    year: 2021,
};
library.updateBook(2, updateBookDTO);
