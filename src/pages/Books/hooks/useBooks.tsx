import { useState } from 'react';
import { Book } from '../types/book-types';

function useBooks() {
  const [books, setBooks] = useState<Book[]>([{ id: crypto.randomUUID(), name: 'Outliers' , status: 'read', logs: [] }]);

  const addBook = (book: Book) => {
    setBooks([...books, book]);
  };

  const updateBook = (book: Book) => {
    setBooks(books.map(
      x=>{
        if(x.id === book.id)
          return book;

        return x;
      }
    ))
  }
 
  return { books, addBook, updateBook };
}

export default useBooks;
