import { Button, MultiSelect, Textarea } from '@mantine/core';
import { useState } from 'react';
import { forumTopics } from '../../../static-data/StaticData';
import { ForumEntry } from '../types/forum-types';

interface ForumEntryModalProps {
  addForumEntry: (forumEntry: ForumEntry) => void;
  close: () => void;
}

function ForumEntryModal({ addForumEntry, close }: ForumEntryModalProps) {
  const [forumEntry, setForumEntry] = useState<ForumEntry>({
    id: crypto.randomUUID(),
    date: new Date(),
    message: '',
    userId: crypto.randomUUID(),
    tags: [],
  });

  const handleForumEntryMessageChange = (value: string) => {
    setForumEntry({ ...forumEntry, message: value });
  };

  const handleTagsOnClick = (values: string[]) => {
    setForumEntry({ ...forumEntry, tags: values });
  };

  const handleSaveQuestionModal = () => {
    addForumEntry(forumEntry);

    close();
  };

  return (
    <>
      <MultiSelect
        onChange={e => handleTagsOnClick(e)}
        required
        label="Select Entry Tags"
        data={forumTopics}
      />
      <Textarea
        onChange={e => handleForumEntryMessageChange(e.target.value)}
        required
        autosize
        label="Message"
      />
      <Button mt={5} onClick={handleSaveQuestionModal}>
        Save
      </Button>
    </>
  );
}

export default ForumEntryModal;
