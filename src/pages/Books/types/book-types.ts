import { z } from 'zod';

const BookLogSchema = z.object({
  id: z.string().uuid(),
  readedPage: z.number().or(z.string()).optional(),
  readedDate: z.date().optional(),
});

const BookSchema = z.object({
  id: z.string().uuid(),
  name: z.string().optional(),
  author: z.string().optional(),
  page: z.number().or(z.string()).optional(),
  type: z.string().optional(),
  status: z.union([z.literal('read'), z.literal('reading'), z.literal('planned')]),
  logs: z.array(BookLogSchema),
});

type Book = z.infer<typeof BookSchema>;
type BookLog = z.infer<typeof BookLogSchema>;

export type { Book, BookLog };

