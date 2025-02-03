import { Button, Modal, Table } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Book } from '../types/book-types';
import Log from './Log';

interface BookDetailItemProps {
  book: Book;
  updateBook: (book: Book)=>void;
}

function BookLineItem({ book, updateBook }: BookDetailItemProps) {
  const [opened, { open, close }] = useDisclosure();

  const handleLogReading = () => {
    open();
  };

  return (
    <>
      <Table.Tr key={book.id}>
        <Table.Td>{book.name}</Table.Td>
        <Table.Td>{book.author}</Table.Td>
        <Table.Td>{book.page}</Table.Td>
        <Table.Td>{book.status}</Table.Td>
        <Button onClick={handleLogReading}>Log Reading</Button>
      </Table.Tr>

      <Modal opened={opened} onClose={close} title="Book Logs">
        <Log book={book} updateBook={updateBook}></Log>
      </Modal>
    </>
  );
}

export default BookLineItem;
