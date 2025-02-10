import { ActionIcon, Flex, Modal, MultiSelect, ScrollArea, Tooltip } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useMemo, useState } from 'react';
import { RiQuestionnaireFill } from 'react-icons/ri';
import { forumTopics } from '../../static-data/StaticData';
import ForumCard from './components/ForumCard';
import ForumEntryModal from './components/ForumEntryModal';
import useForumEntries from './hooks/useForumEntries';
import { ForumEntry } from './types/forum-types';

function Forum() {
  const { forumEntries, handleAddForumEntry } = useForumEntries();

  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const filterForumEntriesByTag = (forumEntries: ForumEntry[], tags: string[]) => {
    if (tags.length === 0) return forumEntries;

    const returnArray: ForumEntry[] = [];

    forumEntries.map(fe => {
      fe.tags.map(t => {
        if (tags.includes(t)) {
          if (!returnArray.includes(fe)) returnArray.push(fe);
        }
      });
    });

    return returnArray;
  };

  const filteredForum = useMemo(
    () => filterForumEntriesByTag(forumEntries, selectedTags),
    [forumEntries, selectedTags]
  );

  const [opened, { open, close }] = useDisclosure();

  return (
    <>
      <MultiSelect
        mb={5}
        w={250}
        label="Select Entry Tags to filter"
        data={forumTopics}
        value={selectedTags}
        onChange={setSelectedTags}
      />
      <ScrollArea>
        <Flex direction={'row'} justify={'space-between'}>
          <Flex direction={'column'}>
            {filteredForum.map(x => (
              <Flex mt={5} key={x.id}>
                <ForumCard info={x}></ForumCard>
              </Flex>
            ))}
          </Flex>
          <Tooltip label="Agalara Sor" position="bottom">
            <ActionIcon color="black" size={'lg'}>
              <RiQuestionnaireFill onClick={open}></RiQuestionnaireFill>
            </ActionIcon>
          </Tooltip>
        </Flex>
      </ScrollArea>

      <Modal opened={opened} onClose={close} title="Ask to Forum">
        <ForumEntryModal addForumEntry={handleAddForumEntry} close={close}></ForumEntryModal>
      </Modal>
    </>
  );
}

export default Forum;
