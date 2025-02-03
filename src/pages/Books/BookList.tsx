import { Button, Flex, Modal, Table } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import AddBookModal from './components/AddBookModal';
import BookLineItem from './components/BookLineItem';
import useBooks from './hooks/useBooks';

function BookList() {

  const [opened, { open, close }] = useDisclosure(false);
   
  const { books, addBook, updateBook } = useBooks();
 
  const handleAddBook = () => {
     open();
  };

  return (
    <>
      <Flex>
        <Button mt="md" onClick={() => handleAddBook()}>
          Add Book
        </Button>
      </Flex>

      <Table>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Book Name</Table.Th>
            <Table.Th>Author Name</Table.Th>
            <Table.Th>Page</Table.Th>
            <Table.Th>Status</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {books.map(x => (
            <BookLineItem key={x.id} book={x} updateBook={updateBook}></BookLineItem>
          ))}
        </Table.Tbody>
      </Table>

      <Modal size={'xl'} opened={opened} onClose={close} title="Add Book" centered>
        <AddBookModal addBook={addBook} closeOnSave={close}></AddBookModal>
      </Modal>
    </>
  );
}

export default BookList;
