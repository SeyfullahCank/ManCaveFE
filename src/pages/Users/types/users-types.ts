import { z } from 'zod';

const UserTypeSchema = z.object({
  id: z.number(),
  email: z.string().email(),
  first_name: z.string(),
  last_name: z.string(),
  avatar: z.string(),
});

type User = z.infer<typeof UserTypeSchema>;

export type { User };
