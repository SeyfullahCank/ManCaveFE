import { ForumCardInfo } from '../pages/Forum/types/forum-types';

const exercises = ['Pull Up', 'Chest Press', 'Lateral Raise', 'Military Press', 'Face Pull'];

const forumTopics = [
  'Cars',
  'Books',
  'Workout',
  'Company',
  'Question',
  'Suggestion',
  'Warning',
  'Complaint',
];

const forumCardInfos = [
  {
    id: crypto.randomUUID(),
    date: new Date(),
    message: 'forum content 1',
    userId: crypto.randomUUID(),
  },
  {
    id: crypto.randomUUID(),
    date: new Date(),
    message: 'forum content 2',
    userId: crypto.randomUUID(),
  },
  {
    id: crypto.randomUUID(),
    date: new Date(),
    message: 'forum content 3',
    userId: crypto.randomUUID(),
  },
  {
    id: crypto.randomUUID(),
    date: new Date(),
    message: 'forum content 4',
    userId: crypto.randomUUID(),
  },
  {
    id: crypto.randomUUID(),
    date: new Date(),
    message: 'forum content 5',
    userId: crypto.randomUUID(),
  },
  {
    id: crypto.randomUUID(),
    date: new Date(),
    message: 'forum content 6',
    userId: crypto.randomUUID(),
  },
] as ForumCardInfo[];

export { exercises, forumCardInfos, forumTopics };
