import { MantineProvider } from "@mantine/core";
import { ModalsProvider } from "@mantine/modals";
import { StrictMode } from "react";
import AppRouter from "./AppRouter";
import { AuthenticationProvider } from "./authentication/context/AuthenticationContext";

function App() {
  return (
    <StrictMode>
      <AuthenticationProvider>
        <MantineProvider>
          <ModalsProvider>
            <AppRouter />
          </ModalsProvider>
        </MantineProvider>
      </AuthenticationProvider>
    </StrictMode>
  );
}

export default App;
