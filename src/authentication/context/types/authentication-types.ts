interface AuthenticatedUser {
  userId: string;
  name: string;
  surname: string;
}

type AuthenticationRequest = {
  username: string;
  password: string;
};

export type { AuthenticatedUser, AuthenticationRequest };

