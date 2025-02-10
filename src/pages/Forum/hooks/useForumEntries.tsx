import { useReducer } from 'react';
import forumReducer from '../reducers/forumReducer';
import { ForumEntry } from '../types/forum-types';

function useForumEntries() {
  const [forumEntries, dispatch] = useReducer(forumReducer, []);

  const handleAddForumEntry = (value: ForumEntry) => {
    dispatch({ entry: value, type: 'Add' });
  };

  const handleUpdateForumEntry = (value: ForumEntry) => {
    dispatch({ type: 'Update', entry: value });
  };

  const handleDeleteForumEntry = (value: ForumEntry) => {
    dispatch({ type: 'Delete', entry: value });
  };

  const handleReplaceAllForumEntries = (entries: ForumEntry[]) => {
    dispatch({ type: 'Replace', entry: entries });
  };

  return {
    forumEntries,
    handleAddForumEntry,
    handleUpdateForumEntry,
    handleDeleteForumEntry,
    handleReplaceAllForumEntries,
  };
}

export default useForumEntries;
