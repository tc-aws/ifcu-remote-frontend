import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useSelector } from "react-redux";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import "./App.css";
import { PageAlert, PageDialogBox, PageLoading, Welcome } from "./components";
import { USER_ROLE } from "./config";
import {
  Account,
  EditProfile,
  ForgetPassword,
  Game,
  Login,
  Main,
  Matches,
  News,
  NotFound,
  Profile,
  Rankings,
  Register,
  RegisterAdmin,
  TopDecks,
  Tournament,
  View,
  ViewMatch,
} from "./pages";
import { Edit, MyTournaments } from "./pages/Manage";
import { RootState } from "./state/store";
import { getUser, initSelectedGame } from "./utils";

const theme = createTheme({
  palette: {
    primary: {
      main: `#0e778d`,
    },
    secondary: {
      main: `#444`,
    },
  },
});

window.setTimeout(() => {
  initSelectedGame();
}, 300);

function App() {
  const user = getUser();

  const ROUTES_CONFIG = [
    // Game
    {
      path: "/",
      element: <Welcome />,
      allowed: [USER_ROLE.GUEST, USER_ROLE.PLAYER, USER_ROLE.MERCHANT],
    },
    {
      path: "/main",
      element: <Main />,
      allowed: [USER_ROLE.GUEST, USER_ROLE.PLAYER, USER_ROLE.MERCHANT],
    },
    {
      path: "/game",
      element: <Game />,
      allowed: [USER_ROLE.GUEST, USER_ROLE.PLAYER, USER_ROLE.MERCHANT],
    },
    {
      path: "/game/top-decks",
      element: <TopDecks />,
      allowed: [USER_ROLE.GUEST, USER_ROLE.PLAYER, USER_ROLE.MERCHANT],
    },
    {
      path: "/game/tournament",
      element: <Tournament />,
      allowed: [USER_ROLE.GUEST, USER_ROLE.PLAYER, USER_ROLE.MERCHANT],
    },
    {
      path: "/game/tournament?:tabId",
      element: <Tournament />,
      allowed: [USER_ROLE.GUEST, USER_ROLE.PLAYER, USER_ROLE.MERCHANT],
    },
    {
      path: "/game/matches",
      element: <Matches />,
      allowed: [USER_ROLE.GUEST, USER_ROLE.PLAYER, USER_ROLE.MERCHANT],
    },
    {
      path: "/game/rankings",
      element: <Rankings />,
      allowed: [USER_ROLE.GUEST, USER_ROLE.PLAYER, USER_ROLE.MERCHANT],
    },
    {
      path: "/game/news",
      element: <News />,
      allowed: [USER_ROLE.GUEST, USER_ROLE.PLAYER, USER_ROLE.MERCHANT],
    },

    // User
    {
      path: "/auth/login",
      element: <Login />,
      allowed: [USER_ROLE.GUEST],
    },
    {
      path: "/auth/login?cb=:callback&tid=:tournamentId&a=:alertMsg",
      element: <Login />,
      allowed: [USER_ROLE.GUEST],
    },
    {
      path: "/auth/register-admin",
      element: <RegisterAdmin />,
      allowed: [USER_ROLE.GUEST],
    },
    {
      path: "/auth/register-merchant",
      element: <RegisterAdmin />,
      allowed: [USER_ROLE.GUEST],
    },
    {
      path: "/auth/register",
      element: <Register />,
      allowed: [USER_ROLE.GUEST],
    },
    {
      path: "/user/account",
      element: <Account />,
      allowed: [USER_ROLE.PLAYER, USER_ROLE.MERCHANT],
    },
    {
      path: "/user/edit/profile",
      element: <EditProfile />,
      allowed: [USER_ROLE.PLAYER, USER_ROLE.MERCHANT],
    },
    {
      path: "/auth/forget-password",
      element: <ForgetPassword />,
      allowed: [USER_ROLE.GUEST],
    },
    {
      path: "/user/profile/:username",
      element: <Profile />,
      allowed: [USER_ROLE.GUEST, USER_ROLE.PLAYER, USER_ROLE.MERCHANT],
    },

    // Manage Tournament & Manage Top Deck
    {
      path: "/manage/tournament",
      element: <MyTournaments />,
      allowed: [USER_ROLE.MERCHANT],
    },
    {
      path: "/manage/tournament?:tabId",
      element: <MyTournaments />,
      allowed: [USER_ROLE.MERCHANT],
    },
    {
      path: "/manage/tournament/edit/:tournamentId",
      element: <Edit />,
      allowed: [USER_ROLE.MERCHANT],
    },
    {
      path: "/manage/top-deck/edit/:tournamentId",
      element: <ViewMatch />,
      allowed: [USER_ROLE.MERCHANT],
    },

    // View Tournament
    {
      path: "/tournament/:tournamentId",
      element: <View />,
      allowed: [USER_ROLE.GUEST, USER_ROLE.PLAYER, USER_ROLE.MERCHANT],
    },
    {
      path: "/tournament/match/:tournamentId",
      element: <ViewMatch />,
      allowed: [USER_ROLE.GUEST, USER_ROLE.PLAYER, USER_ROLE.MERCHANT],
    },
  ];

  const routes = ROUTES_CONFIG.map((e, key) => {
    return e.allowed.includes(user.role) ? (
      <Route key={key} path={e.path} element={e.element} />
    ) : null;
  });

  const pageLoading = useSelector(
    (state: RootState) => state.pageLoading.toggle
  );

  const alertDetail = useSelector((state: RootState) => state.pageAlert.detail);

  const dialogDetail = useSelector(
    (state: RootState) => state.pageDialog.detail
  );

  return (
    <ThemeProvider theme={theme}>
      <Router>
        <Routes>
          {routes}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>
      <PageLoading pageLoading={pageLoading} />
      <PageAlert alertDetail={alertDetail} />
      <PageDialogBox dialogDetail={dialogDetail} />
    </ThemeProvider>
  );
}

export default App;
