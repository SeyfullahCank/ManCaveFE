import { Flex } from '@mantine/core';
import { useState } from 'react';
import { FaBookSkull } from 'react-icons/fa6';
import { GiWolfHowl } from 'react-icons/gi';
import { useNavigate } from 'react-router-dom';
import MenuItem from '../../components/MenuItem';
import routes from '../../constants/routes';

interface NavbarProps {
  name: string;
  route: string;
  icon: React.ReactNode;
}

function Navbar() {
  const [isSelected, setIsSelected] = useState<string>('');

  const navigate = useNavigate();

  const menuItems: NavbarProps[] = [
    { name: 'Books', route: routes.books, icon: <FaBookSkull size={30} /> },
    { name: 'Workouts', route: routes.workouts, icon: <GiWolfHowl size={30} /> },
  ];

  const handleMenuItemSelect = (route: string) => {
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
