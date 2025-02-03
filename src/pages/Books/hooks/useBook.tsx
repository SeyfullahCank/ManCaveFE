import { useState } from 'react';
import { Book } from '../types/book-types';

function useBook() {
  const [book, setBook] = useState<Book>({ id: crypto.randomUUID(), status: 'planned', logs: [] });

  return { book, setBook};
}

export default useBook;
