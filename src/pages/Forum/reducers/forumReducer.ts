import { ForumEntry } from '../types/forum-types';

type ForumReduceAction = {
  type: 'Add' | 'Update' | 'Delete';
  entry: ForumEntry;
};

type ForumReplaceAction = {
  type: 'Replace';
  entry: ForumEntry[];
};

type ReducerActions = ForumReduceAction | ForumReplaceAction;

const forumReducer = (forumEntries: ForumEntry[], action: ReducerActions) => {
  switch (action.type) {
    case 'Add': {
      return [...forumEntries, action.entry];
    }
    case 'Update': {
      return forumEntries.map(forumEntry => {
        if (forumEntry.id === action.entry.id) {
          return action.entry;
        } else {
          return forumEntry;
        }
      });
    }
    case 'Delete': {
      return forumEntries.filter(x => x.id !== action.entry.id);
    }
    case 'Replace': {
      return action.entry;
    }
    default: {
      return forumEntries;
    }
  }
};

export default forumReducer;
