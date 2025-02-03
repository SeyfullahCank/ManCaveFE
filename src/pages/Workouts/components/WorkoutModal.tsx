import { Button, Divider, Flex, NumberInput, Select, Table, TextInput } from '@mantine/core';
import { DatePickerInput } from '@mantine/dates';
import { useState } from 'react';
import { exercises } from '../../../static-data/StaticData';
import { Workout, WorkoutDetail } from '../types/workout-types';

interface WorkoutModalProps {
  closeOnSave: () => void;
  addWorkout: (workout: Workout) => void;
  updateWorkout: (workout: Workout) => void;
  workout: Workout | null;
}

function WorkoutModal({ closeOnSave, addWorkout, updateWorkout, workout }: WorkoutModalProps) {
  const [workoutInfo, setWorkoutInfo] = useState<Workout>(
    workout ? workout : { name: '', date: new Date(), details: [] }
  );

  const [workoutDetail, setWorkoutDetail] = useState<WorkoutDetail>({
    exercise: '',
    repetition: 0,
    set: 0,
  });

  const handleWorkoutNameChange = (value: string) => {
    setWorkoutInfo({ ...workoutInfo, name: value });
  };

  const handleSelectExercise = (value: string | null) => {
    setWorkoutDetail({ ...workoutDetail, exercise: value });
  };

  const handleSetsOnChange = (value: string | number) => {
    setWorkoutDetail({ ...workoutDetail, set: value });
  };

  const handleRepetitionsOnChange = (value: string | number) => {
    setWorkoutDetail({ ...workoutDetail, repetition: value });
  };

  const handleAddExercise = () => {
    setWorkoutInfo({
      ...workoutInfo,
      details: [
        ...workoutInfo.details,
        {
          exercise: workoutDetail.exercise,
          repetition: workoutDetail.repetition,
          set: workoutDetail.set,
        },
      ],
    });

    setWorkoutDetail({ exercise: null, repetition: '', set: '' });
  };

  const handleSaveWorkout = () => {
 
    if (!workoutInfo) return;

    if (workout === null) {
      addWorkout(workoutInfo);
      closeOnSave();
      return;
    }

    updateWorkout(workoutInfo);
    closeOnSave();
  };

  return (
    <>
      <Flex direction={'column'}>
        <Flex direction={'row'} gap={15}>
          <TextInput
            value={workoutInfo.name}
            onChange={e => handleWorkoutNameChange(e.currentTarget.value)}
            label="Workout Name"></TextInput>
          <DatePickerInput
            value={workoutInfo.date}
            label="Workout Date"
            allowDeselect
            placeholder="Click to select workout date"
          />
        </Flex>
        <Flex align={'center'} direction={'row'} gap={15}>
          <Select
            label="Exercise"
            placeholder="Select Exercise"
            data={exercises}
            value={workoutDetail.exercise}
            onChange={value => handleSelectExercise(value)}></Select>
          <NumberInput
            label="Sets"
            value={workoutDetail.set}
            onChange={value => handleSetsOnChange(value)}
          />
          <NumberInput
            label="Repetitions"
            value={workoutDetail.repetition}
            onChange={value => handleRepetitionsOnChange(value)}
          />
          <Button mt={25} onClick={handleAddExercise}>
            Add
          </Button>
        </Flex>

        <Divider my={10} />
        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Td>Exercise Name</Table.Td>
              <Table.Td>Sets</Table.Td>
              <Table.Td>Repetitions</Table.Td>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {workoutInfo.details.map(x => (
              <Table.Tr key={x.exercise}>
                <Table.Td>{x.exercise}</Table.Td>
                <Table.Td>{x.set}</Table.Td>
                <Table.Td>{x.repetition}</Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>

        <Button onClick={handleSaveWorkout}>Save</Button>
      </Flex>
    </>
  );
}

export default WorkoutModal;
