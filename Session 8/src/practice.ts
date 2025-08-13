class Book{
    id: number
    title: string
    author: string
    year: number
    constructor(id: number, title: string, author: string, year: number){
        this.id= id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
}

class Library<T>{
    private books: T[] = [];
    addBook(book: T):void{
        this.books.push(book);
    }
    getBookById(id: number): T| undefined{
        return this.books.find((book:T)=>(book as Book).id === id);
    }
    removeBook(id:number): void{
        this.books = this.books.filter((book:T)=>(book as Book). id !== id);
    }
    updateBook(id:number|string, newBook:T):void{
        const index = this.books.findIndex((book:T)=>(book as Book). id === id);
        if(index !== -1){
            this.books[index] = newBook;
        }
    }
    listBooks(): T[]{
        return this.books;
    }
    findBooksByTitleOrAuthor(searchItem: string): T[]{
        return this.books.filter((book:T)=>
        (book as Book).title?.toLocaleLowerCase().includes(searchItem.toLocaleLowerCase()) ||
        (book as Book).author?.toLocaleLowerCase().includes(searchItem.toLocaleLowerCase())
        )
    }
    findBooksByYear(year: number): T[]{
        return this.books.filter((book:T)=>(book as Book).year === year);
    }
}
const library = new Library<Book>();

const book1 = new Book(1, "The Great Gatsby", "F. Scott Fitzgerald", 1925);
const book2 = new Book(1, "The Great Gatsby", "F. Scott Fitzgerald", 1925);
const book3 = new Book(1, "The Great Gatsby", "F. Scott Fitzgerald", 1925);
library.addBook(book1);
library.addBook(book2)
library.addBook(book3);
console.log("List of books in th library", library.listBooks());
console.log("Book with Id 1:", library.getBookById(1));
//cap nhat thong tin sach
const updateBookDTO: Omit<Book, `id`> = {
    title:"Sach 4",
    author: "Le Van A",
    year: 2021,
};
library.updateBook(2, updateBookDTO as Book);


