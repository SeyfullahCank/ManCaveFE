import { Button, Modal } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Column, GenericGrid } from '../../components/GenericGrid/GenericGrid';
import BerberAppointmentModal from './components/BerberAppointmentModal';
import BerberDefinitionModal from './components/BerberDefinitionModal';
import useBerbers from './hooks/useBerbers';
import { BerberInfo } from './types/berber-types';

function Berber() {
  const [opened, { open, close }] = useDisclosure();

  const [appointmenModalOpened, { open: openAppointmentModal, close: closeAppointmentModal }] =
    useDisclosure();

  const { berbers, addBerber } = useBerbers();

  const handleAddBerber = () => {
    open();
  };

  const columns: Column<BerberInfo>[] = [
    { field: 'id', isHidden: true },
    {
      displayName: 'Name',
      field: 'name',
    },
    {
      displayName: 'Address',
      field: 'address',
    },
    {
      displayName: 'Hair Cut Price',
      field: 'haircutPrice',
    },
    {
      displayName: 'Beard Trim Price',
      field: 'beardTrimPrice',
    },
  ];

  const onBerberRowClick = (berber: BerberInfo) => {
    openAppointmentModal();
  };

  return (
    <>
      <Button onClick={handleAddBerber}>Add Berber</Button>

      <GenericGrid
        records={berbers}
        columns={columns}
        key="id"
        onRowClick={onBerberRowClick}
        useTooltip={true}
        tooltipMessage="Click to get an appointment"
      />

      <Modal opened={opened} onClose={close} title="Add Berber">
        <BerberDefinitionModal close={close} addBerber={addBerber}></BerberDefinitionModal>
      </Modal>

      <Modal
        opened={appointmenModalOpened}
        onClose={closeAppointmentModal}
        title="Berber Appointment"
        size={'70%'}>
        <BerberAppointmentModal close={closeAppointmentModal}></BerberAppointmentModal>
      </Modal>
    </>
  );
}

export default Berber;
