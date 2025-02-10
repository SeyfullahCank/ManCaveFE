import { Button, Container, NumberInput, TextInput } from '@mantine/core';
import { useForm, zodResolver } from '@mantine/form';
import { z } from 'zod';
import { BerberInfo } from '../types/berber-types';

interface BerberDefinitionModalProps {
  addBerber: (berber: BerberInfo) => void;
  close: () => void;
}

function BerberDefinitionModal({ addBerber, close }: BerberDefinitionModalProps) {
  const validationSchema = z.object({
    id: z.string().uuid(),
    name: z
      .string()
      .min(1, { message: 'This field is required.' })
      .max(100, { message: 'Max 100 characters allowed.' }),
    address: z
      .string()
      .min(1, { message: 'This field is required.' })
      .max(1000, { message: 'Max 1000 characters allowed.' }),
    haircutPrice: z.number().min(1),
    beardTrimPrice: z.number().min(1),
  });

  const form = useForm<BerberInfo>({
    initialValues: {
      id: crypto.randomUUID(),
      name: '',
      address: '',
      haircutPrice: 1,
      beardTrimPrice: 1,
    },

    validate: zodResolver(validationSchema),
  });

  const handleSaveBerberDefinition = () => {
    const validationResult = form.validate();

    /// Kullanım örneği olarak bırakıldı.
    // if (validationResult.hasErrors) {
    //   toast.error(
    //     Object.entries(validationResult.errors)
    //       .map(x => x[1])
    //       .toString()
    //       .replace(',', '\n')
    //   );
    // }

    if (!form.isValid()) {
      return;
    }

    addBerber(form.values);

    close();
  };

  return (
    <Container>
      <form>
        <TextInput
          label="Name"
          // value={berber.name}
          {...form.getInputProps('name')}
          // onChange={e => handleNameChange(e.target.value)}
        />
        <TextInput
          label="Address"
          // value={berber.address}
          {...form.getInputProps('address')}
          // onChange={e => handleAddressChange(e.target.value)}
        />
        <NumberInput
          label="Haircut Price"
          // value={berber.haircutPrice}
          {...form.getInputProps('haircutPrice')}
          // onChange={e => handleHaircutPriceChange(e)}
        />
        <NumberInput
          label="Beard Trim Price"
          // value={berber.beardTrimPrice}
          {...form.getInputProps('beardTrimPrice')}
          // onChange={e => handleBeardTrimPriceChange(e)}
        />
      </form>
      <Button onClick={handleSaveBerberDefinition}>Save</Button>
    </Container>
  );
}

export default BerberDefinitionModal;
