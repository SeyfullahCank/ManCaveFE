import { ActionIcon, Button, Divider, Flex, NumberInput, Table } from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import { useState } from 'react';
import { RiDeleteBin5Line } from 'react-icons/ri';
import { Book, BookLog } from '../types/book-types';

interface BookLogProps {
  book: Book;
  updateBook: (book: Book) => void;
}

function Log({ book, updateBook }: BookLogProps) {
  const [log, setBookLog] = useState<BookLog>();
  
  const handleReadedPageChange = (value: string | number) => {
    if (!value) return;

    setBookLog({ ...log, readedPage: value });
  };

  const handleReadedDateChange = (value: Date | null) => {
    if (!value) return;

    setBookLog({ ...log, readedDate: value });
  };

  const handleAddLog = () => {
 
    updateBook({
      ...book,
      logs: [
        ...book.logs,
        {
          readedPage: log?.readedPage,
          readedDate: log?.readedDate,
        },
      ],
    }); 
  };

  const handleDeleteLog = (log: BookLog) => {
 alert('delete icon');
  }

  return (
    <>
      <Flex justify={'space-between'} gap={5} direction={'row'}>
        <NumberInput label="Readed Page" onChange={value => handleReadedPageChange(value)} />
        <DatePickerInput label="Readed Date" onChange={e => handleReadedDateChange(e)} />
      </Flex>

      <Button mt={5} onClick={handleAddLog}>
        Add Log
      </Button>
      <Divider size={'md'} mt={5} />
      <Table>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Readed Page</Table.Th>
            <Table.Th>Readed Date</Table.Th>
          </Table.Tr>
        </Table.Thead>
        {book.logs.map(log => (
          <Table.Tr>
            <Table.Td>{log.readedPage}</Table.Td>
            <Table.Td>{log.readedDate?.toLocaleDateString()}</Table.Td>
            <Table.Td>
              <ActionIcon aria-selected={'true'} size={25} onClick={() => handleDeleteLog(log)}>
                <RiDeleteBin5Line />
              </ActionIcon>
            </Table.Td>
          </Table.Tr>
        ))}
      </Table>
    </>
  );
}

export default Log;
