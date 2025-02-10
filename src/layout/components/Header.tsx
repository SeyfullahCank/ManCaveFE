import { Burger, Button, Flex, Text } from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import { useAuthenticationContext } from '../../authentication/context/AuthenticationContext';
import routes from '../../constants/routes';
import { useLayoutActions } from '../store/useLayoutStore';

interface HeaderProps {
  mobileOpened: boolean;
  desktopOpened: boolean;
  toggleMobile: () => void;
  toggleDesktop: () => void;
}

function Header({ mobileOpened, desktopOpened, toggleMobile, toggleDesktop }: HeaderProps) {
  const navigate = useNavigate();

  const auth = useAuthenticationContext();

  const { clearCurrentPage } = useLayoutActions();

  const handleBeniSal = () => {
    auth.logoutUser();
    clearCurrentPage();
    navigate(routes.login);
  };

  return (
    <Flex align={'center'} mt={10} mx={10} direction={'row'} justify={'space-between'}>
      <Flex gap={5}>
        <Burger opened={mobileOpened} onClick={toggleMobile} hiddenFrom="sm" size="sm" />
        <Burger opened={desktopOpened} onClick={toggleDesktop} visibleFrom="sm" size="sm" />
        <Text>{auth.currentUser?.name} olarak Mağaramda mutluyum!</Text>
      </Flex>

      <Button onClick={() => handleBeniSal()}>Beni Sal</Button>
    </Flex>
  );
}

export default Header;
