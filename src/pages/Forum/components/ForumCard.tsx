import { Avatar, Card, Group, Text } from '@mantine/core';
import { ForumEntry } from '../types/forum-types';

interface ForumCardProps {
  info: ForumEntry;
}

function ForumCard({ info }: ForumCardProps) {
  return (
    <Card
      style={{ cursor: 'pointer' }}
      withBorder
      shadow="lg"
      onClick={() => alert(info.tags)}
      miw={350}>
      <Group>
        <Avatar
          src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-1.png"
          alt="Jacob Warnhalter"
          radius="xl"
        />
        <div>
          <Text size="sm">Jacob Warnhalter</Text>
          <Text size="xs" c="dimmed">
            {info.date.toLocaleDateString()}
          </Text>
        </div>
      </Group>
      <Text pl={54} pt="sm" size="sm">
        {info.message}
      </Text>
    </Card>
  );
}

export default ForumCard;
