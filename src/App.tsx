import { MantineProvider } from "@mantine/core";
import { ModalsProvider } from "@mantine/modals";
import { QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { Toaster } from 'react-hot-toast';
import AppRouter from "./AppRouter";
import { AuthenticationProvider } from "./authentication/context/AuthenticationContext";
import queryClient from './lib/query-client';

function App() {
  return (
    <StrictMode>
      <AuthenticationProvider>
        <QueryClientProvider client={queryClient}>
          <MantineProvider>
            <ModalsProvider>
              <Toaster />
              <AppRouter />
            </ModalsProvider>
          </MantineProvider>
        </QueryClientProvider>
      </AuthenticationProvider>
    </StrictMode>
  );
}

export default App;
