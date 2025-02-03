import { Button, NumberInput, Select, TextInput } from '@mantine/core';
import { useState } from 'react';
import { Book } from '../types/book-types';

interface AddBookModalProps {
  addBook: (book: Book) => void;
  closeOnSave: () => void;
}

function AddBookModal({ addBook, closeOnSave }: AddBookModalProps) {
  const [book, setBook] = useState<Book>({ id: crypto.randomUUID(), name: '', status: 'planned' , logs:[]});

  const handleBookNameChange = (value: string) => {
    if (!value) return;
    setBook({ ...book, name: value });
  };

  const handleAuthorNameChange = (value: string) => {
    if (!value) return;
    setBook({ ...book, author: value });
  };

  const handlePageChange = (value: string | number) => {
    if (!value) return;

    setBook({ ...book, page: value });
  };

  const handleBookTypeSelect = (value: string | null) => {
    if (!value) return;

    setBook({ ...book, type: value });
  };

  const handleSaveBook = () => {
    addBook(book);
    closeOnSave();
  };

  return (
    <>
      <TextInput label={'Book Name'} onChange={e => handleBookNameChange(e.target.value)} />
      <TextInput label={'Author Name'} onChange={e => handleAuthorNameChange(e.target.value)} />
      <NumberInput label={'Page'} onChange={value => handlePageChange(value)} />
      <Select
        label={'Type'}
        onChange={e => handleBookTypeSelect(e)}
        data={[
          { value: 'fiction', label: 'Fiction' },
          { value: 'education', label: 'Education' },
        ]}
      />
      <Button mt={5} onClick={() => handleSaveBook()}>
        Save
      </Button>
    </>
  );
}

export default AddBookModal;
