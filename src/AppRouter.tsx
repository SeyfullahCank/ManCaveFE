import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { RequireAuthentication } from './authentication/context/AuthenticationContext';
import routes from './constants/routes';
import Main from './layout/Main';
import Berber from './pages/Berber/Berber';
import BookList from './pages/Books/BookList';
import Forum from './pages/Forum/Forum';
import Login from './pages/Login/Login';
import Users from './pages/Users/Users';
import WorkoutList from './pages/Workouts/WorkoutList';

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={routes.login} element={<Login />} />
        <Route
          path={routes.main}
          element={
            <RequireAuthentication>
              <Main />
            </RequireAuthentication>
          }
        />
        <Route
          path={routes.books}
          element={
            <RequireAuthentication>
              <Main>
                <BookList />
              </Main>
            </RequireAuthentication>
          }
        />
        <Route
          path={routes.workouts}
          element={
            <RequireAuthentication>
              <Main>
                <WorkoutList />
              </Main>
            </RequireAuthentication>
          }
        />
        <Route
          path={routes.forum}
          element={
            <RequireAuthentication>
              <Main>
                <Forum />
              </Main>
            </RequireAuthentication>
          }
        />
        <Route
          path={routes.users}
          element={
            <RequireAuthentication>
              <Main>
                <Users />
              </Main>
            </RequireAuthentication>
          }
        />
        <Route
          path={routes.berber}
          element={
            <RequireAuthentication>
              <Main>
                <Berber />
              </Main>
            </RequireAuthentication>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRouter;
