import { z } from 'zod';

const BerberSchema = z.object({
  id: z.string().uuid(),
  name: z.string().optional(),
  address: z.string().optional(),
  haircutPrice: z.number().or(z.string()).optional(),
  beardTrimPrice: z.number().or(z.string()).optional(),
});

type BerberInfo = z.infer<typeof BerberSchema>;

export type { BerberInfo };
