import { Flex } from '@mantine/core';
import { useState } from 'react';
import { FaBookSkull } from 'react-icons/fa6';
import { GiCaveman, GiWolfHowl } from 'react-icons/gi';
import { ImScissors } from 'react-icons/im';
import { MdForum } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';
import MenuItem from '../../components/MenuItem';
import routes from '../../constants/routes';
import { useCurrentPage, useLayoutActions } from '../store/useLayoutStore';

interface NavbarProps {
  name: string;
  route: string;
  icon: React.ReactNode;
}

function Navbar() {
  const currentPage = useCurrentPage();

  const [isSelected, setIsSelected] = useState<string>(currentPage?.route || '');

  const navigate = useNavigate();

  const { setCurrentPage } = useLayoutActions();

  const menuItems: NavbarProps[] = [
    { name: 'Books', route: routes.books, icon: <FaBookSkull size={30} /> },
    { name: 'Workouts', route: routes.workouts, icon: <GiWolfHowl size={30} /> },
    { name: 'Forum', route: routes.forum, icon: <MdForum size={30} /> },
    { name: 'Users', route: routes.users, icon: <GiCaveman size={30} /> },
    { name: 'Berber', route: routes.berber, icon: <ImScissors size={30} /> },
  ];

  const handleMenuItemSelect = (route: string) => {
    setCurrentPage({ route: route, name: '' });

    setIsSelected(route);
    navigate(route);
  };

  return (
    <>
      <Flex direction={'column'} ml={10} gap={10}>
        {menuItems.map(item => (
          <MenuItem
            handleMenuItemSelect={handleMenuItemSelect}
            isSelected={isSelected}
            key={item.name}
            name={item.name}
            route={item.route}
            icon={item.icon}
          />
        ))}
      </Flex>
    </>
  );
}

export default Navbar;
