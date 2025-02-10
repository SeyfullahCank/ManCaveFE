import { Group, ScrollArea, Table } from '@mantine/core';
import useUsers from './hooks/useUsers';

function Users() {
  const { users, fetchNextPage, hasNextPage } = useUsers();

  const handleLoadMore = async () => {
    await fetchNextPage();
  };

  const userLines = users.map(user => (
    <Table.Tr key={user.id}>
      <Table.Td>{user.id}</Table.Td>
      <Table.Td>{user.avatar}</Table.Td>
      <Table.Td>{user.first_name}</Table.Td>
      <Table.Td>{user.last_name}</Table.Td>
      <Table.Td>{user.email}</Table.Td>
    </Table.Tr>
  ));

  return (
    <>
      <Group h={20}>
        <ScrollArea h={100} onBottomReached={handleLoadMore}>
          <Table>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>ID</Table.Th>
                <Table.Th>AVATAR</Table.Th>
                <Table.Th>FIRST NAME</Table.Th>
                <Table.Th>LAST NAME</Table.Th>
                <Table.Th>EMAIL</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>{userLines}</Table.Tbody>
          </Table>
        </ScrollArea>
      </Group>

      {/* <Divider size={'md'} />

      {hasNextPage && <Button onClick={handleLoadMore}>Load More</Button>} */}
    </>
  );
}

export default Users;
