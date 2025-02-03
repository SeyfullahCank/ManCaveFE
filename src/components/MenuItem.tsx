import { NavLink } from '@mantine/core';
import { IconChevronRight } from '@tabler/icons-react';
import { useNavigate } from 'react-router-dom';

interface MenuItemProps {
  icon: React.ReactNode;
  name: string;
  route: string;
  handleMenuItemSelect: (route: string) => void;
  isSelected: string;
}

function MenuItem({ name, route, handleMenuItemSelect, isSelected, icon }: MenuItemProps) {
  const navigate = useNavigate();

  return (
    <>
      <NavLink
        label={name}
        active={route === isSelected}
        leftSection={icon}
        onClick={() => handleMenuItemSelect(route)}
        rightSection={
          <IconChevronRight size={12} stroke={1.5} className="mantine-rotate-rtl" />
        }></NavLink>
    </>
  );
}

export default MenuItem;
