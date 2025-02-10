import { z } from 'zod';

const ForumEntrySchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  message: z.string(),
  date: z.date(),
  tags: z.array(z.string()),
});

type ForumEntry = z.infer<typeof ForumEntrySchema>;

export type { ForumEntry };
