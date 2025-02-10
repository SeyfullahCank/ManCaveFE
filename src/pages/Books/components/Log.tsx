import { ActionIcon, Button, Divider, Group, NumberInput, Table } from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { RiDeleteBin5Line } from 'react-icons/ri';
import { Book, BookLog } from '../types/book-types';

interface BookLogProps {
  book: Book;
  updateBook: (book: Book) => void;
}

function Log({ book, updateBook }: BookLogProps) {
  const [log, setBookLog] = useState<BookLog | null>(null);

  const handleReadedPageChange = (value: string | number) => {
    if (!value) return;

    setBookLog({ ...log, readedPage: value, id: crypto.randomUUID() });
  };

  const handleReadedDateChange = (value: Date | null) => {
    if (!value) return;

    setBookLog({ ...log, readedDate: value, id: crypto.randomUUID() });
  };

  const handleAddLog = () => {
    debugger;
    if (!log) {
      toast.error('boş geçme kanka');
      return;
    }

    if (!log || !log?.readedPage || !log?.readedDate) {
      toast.error('boş geçme kanka');
      return;
    }

    updateBook({
      ...book,
      logs: [
        ...book.logs,
        {
          id: crypto.randomUUID(),
          readedPage: log?.readedPage,
          readedDate: log?.readedDate,
        },
      ],
    });

    setBookLog(null);
  };

  const handleDeleteLog = (log: BookLog) => {
    alert('delete icon');
  };

  return (
    <>
      <Group grow>
        <NumberInput
          value={log?.readedPage ?? ''}
          label="Readed Page"
          onChange={value => handleReadedPageChange(value)}
        />
        <DatePickerInput
          value={log?.readedDate ?? null}
          label="Readed Date"
          onChange={e => handleReadedDateChange(e)}
          allowDeselect
        />
      </Group>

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
          <Table.Tr key={log.id}>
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
