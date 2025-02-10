import { Button, Flex, Modal, Table } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useState } from 'react';
import WorkoutModal from './components/WorkoutModal';
import WorkoutStatus from './components/WorkoutStatus';
import useWorkouts from './hooks/useWorkouts';
import { Workout } from './types/workout-types';

function WorkoutList() {
  const { workouts, addWorkout, updateWorkout } = useWorkouts();

  const [opened, { open, close }] = useDisclosure(false);

  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>({
    name: '',
    date: new Date(),
    details: [],
  });

  const handleAddWorkout = () => {
    setSelectedWorkout(null);

    open();
  };

  const handleOpenWorkoutDetail = (name: string) => {
    const workout = workouts.find(x => x.name == name);

    if (!workout) return;

    setSelectedWorkout(workout);
    open();
  };

  const workoutLines = workouts.map(workout => (
    <Table.Tr key={workout.name}>
      <Table.Td>{workout.name}</Table.Td>
      <Table.Td>{workout.date.toLocaleDateString()}</Table.Td>
      <Button onClick={() => handleOpenWorkoutDetail(workout.name)}>Detail</Button>
    </Table.Tr>
  ));

  return (
    <>
      <WorkoutStatus />
      <Flex direction={'column'} gap={5}>
        <Button mt={15} size="xs" w={150} onClick={handleAddWorkout}>
          Add Workout
        </Button>
      </Flex>

      <Table withColumnBorders>
        <Table.Thead>
          <Table.Tr>
            <Table.Td>Workout Name</Table.Td>
            <Table.Td>Workout Date</Table.Td>
            <Table.Td>Detail</Table.Td>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>{workoutLines}</Table.Tbody>
      </Table>

      <Modal size={'xl'} opened={opened} onClose={close} title="Workout Detail" centered>
        <WorkoutModal
          closeOnSave={close}
          addWorkout={addWorkout}
          workout={selectedWorkout}
          updateWorkout={updateWorkout}></WorkoutModal>
      </Modal>
    </>
  );
}

export default WorkoutList;
