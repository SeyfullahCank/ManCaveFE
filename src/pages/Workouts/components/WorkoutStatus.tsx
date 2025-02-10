import { Card, Flex, Group, Paper, Text, UnstyledButton } from '@mantine/core';
import { IconBike, IconRun, IconSwimming } from '@tabler/icons-react';
import dayjs from 'dayjs';
import { useState } from 'react';
import { FaArrowAltCircleLeft, FaArrowAltCircleRight } from 'react-icons/fa';

const data = [
  { icon: IconRun, label: 'Running' },
  { icon: IconSwimming, label: 'Swimming' },
  { icon: IconBike, label: 'Bike' },
];

function WorkoutStatus() {
  const [date, setDate] = useState(new Date(2021, 9, 24));

  const stats = data.map(stat => (
    <Paper radius="md" shadow="md" p="xs" key={stat.label}>
      <stat.icon size={32} stroke={1.5} />
      <div>
        <Text>{stat.label}</Text>
        <Text fz="xs">
          <span>{Math.floor(Math.random() * 6 + 4)}km</span> / 10km
        </Text>
      </div>
    </Paper>
  ));

  return (
    <Card withBorder w={400} shadow="box-shadow">
      <Group>
        <UnstyledButton
          onClick={() => setDate(current => dayjs(current).subtract(1, 'day').toDate())}>
          <FaArrowAltCircleLeft size={16} />
        </UnstyledButton>

        <Flex direction={'row'}>
          <Text px={5}>{dayjs(date).format('DD')}</Text>
          <Text>{dayjs(date).format('MMMM')}</Text>
        </Flex>

        <UnstyledButton onClick={() => setDate(current => dayjs(current).add(1, 'day').toDate())}>
          <FaArrowAltCircleRight size={16} />
        </UnstyledButton>
      </Group>

      <Group mt={10} style={{ flex: 1 }}>
        {stats}
      </Group>
    </Card>
  );
}

export default WorkoutStatus;
