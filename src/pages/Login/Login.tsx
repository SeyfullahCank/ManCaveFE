import { Button, Center, Paper, PaperProps, PasswordInput, Text, TextInput } from '@mantine/core';
import { useForm } from '@mantine/form';
import { upperFirst, useToggle } from '@mantine/hooks';
import { useNavigate } from 'react-router-dom';
import { useAuthenticationContext } from '../../authentication/context/AuthenticationContext';

function Login(props: PaperProps) {
  const navigate = useNavigate();

  const auth = useAuthenticationContext();

  const [type, toggle] = useToggle(['login', 'register']);

  const form = useForm({
    initialValues: {
      username: '',
      password: '',
    },

    validate: {
      // email: val => (/^\S+@\S+$/.test(val) ? null : 'Invalid email'),
      // password: val => (val.length <= 6 ? 'Password should include at least 6 characters' : null),
    },
  });

  const onFormSubmit = () => {
    
    const isAuthenticated = auth.authenticateUser(form.values);

    if (!isAuthenticated){
      
      alert('Hop nereye hemşerim.')
      return;
    } 

    navigate('/');
  };

  return (
    <Center style={{ textAlign: 'center', minHeight: '100vh' }}>
      <Paper radius="md" p="xl" withBorder {...props}>
        <Text>Welcome to ManCave</Text>
        <form
          onSubmit={form.onSubmit(() => {
            onFormSubmit;
          })}>
          <TextInput {...form.getInputProps('username')} required label={'Kimsin?'} />
          <PasswordInput {...form.getInputProps('password')} required label={'Password'} />
          <Button type="submit" radius="xl" onClick={onFormSubmit}>
            {upperFirst(type)}
          </Button>
        </form>
      </Paper>
    </Center>
  );
}

export default Login;
