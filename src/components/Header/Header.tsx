import { Menu } from "@mui/icons-material";
import { Box, IconButton, Stack } from "@mui/material";
import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { GAME_NAMES, USER_ROLE } from "../../config";
import { getSelectedGame, getUser, navTo, parseIcon } from "../../utils";
import { GameSelector } from "./GameSelector";

export const Header: React.FC = () => {
  const location = useLocation();

  const user = getUser();

  const gameName = getSelectedGame();

  const loggedIn = !user.is(USER_ROLE.GUEST);

  const headerButton = (
    name: string,
    onClick: () => void,
    isActived?: boolean
  ) => {
    return (
      <Box
        className={`flex justify-center items-center w-full md:w-auto h-full max-h-16 text-white cursor-pointer px-2 text-center hover:bg-[#eeeeee80] transition duration-200 ease-in-out ${
          isActived ? "bg-[#eeeeee80]" : ""
        }`}
        onClick={onClick}
      >
        {name}
      </Box>
    );
  };

  const getHeaderComponents = (gameName: GAME_NAMES): any => {
    const patterns: RegExp[] = [
      /^\/main/,
      /^\/auth/,
      /^\/tournament\/edit\/\w+$/,
    ];

    for (const pattern of patterns) {
      if (pattern.test(location.pathname)) {
        return <></>;
      }
    }

    if (!gameName) {
      return <></>;
    }

    const isActive = (path: string) => {
      return location.pathname === path;
    };

    const HEADER_BUTTONS = (
      <>
        {/* {headerButton(
          "TOP DECKS",
          () => navTo("/game/top-decks"),
          isActive("/game/top-decks")
        )} */}
        {headerButton(
          "TOURNAMENT",
          () => navTo("/game/tournament"),
          isActive("/game/tournament")
        )}
        {headerButton(
          "MATCHES",
          () => navTo("/game/matches"),
          isActive("/game/matches")
        )}
        {headerButton(
          "RANKING",
          () => navTo("/game/rankings"),
          isActive("/game/rankings")
        )}
        {/* {headerButton(
          "NEWS",
          () => navTo("/game/news"),
          isActive("/game/news")
        )} */}
      </>
    );

    const COMPONENTS = {
      [GAME_NAMES.ALTERED]: (
        <>
          <GameSelector />
          {HEADER_BUTTONS}
        </>
      ),
      [GAME_NAMES.KEYFORGE]: (
        <>
          <GameSelector />
          {HEADER_BUTTONS}
        </>
      ),
      [GAME_NAMES.STARWAR]: (
        <>
          <GameSelector />
          {HEADER_BUTTONS}
        </>
      ),
    } as { [key: string]: any };
    return COMPONENTS[gameName as GAME_NAMES];
  };

  const [showMenuBox, setShowMenuBox] = useState(false);
  const menuBoxToggle = () => {
    setShowMenuBox(!showMenuBox);
  };

  const logoComponent = (
    <Box className="flex justify-start items-center px-4 min-w-[200px] max-w-[200px]">
      <Box
        className="h-full cursor-pointer"
        component={"img"}
        src="/images/logo-v.png"
        onClick={() => navTo("/main")}
      />
    </Box>
  );

  return (
    <>
      {/* pc */}
      <Box className="hidden md:flex justify-between h-15 w-full bg-gradient-to-r from-[#0f8ca7] to-[#0e778d]">
        {logoComponent}
        <Stack
          direction={"row"}
          width={"100%"}
          height={"100%"}
          justifyContent={"center"}
        >
          {getHeaderComponents(gameName)}
        </Stack>
        <Box className="flex justify-end items-center px-4 min-w-[200px] max-w-[200px]">
          {loggedIn ? (
            <>
              <Box className="text-[#fff] truncate overflow-hidden whitespace-no-wrap">
                {user.displayName}
              </Box>
              <Box
                className="h-10 w-10 min-h-10 min-w-10 ml-4 object-cover rounded-full overflow-hidden cursor-pointer"
                component={"img"}
                src={parseIcon(user.icon)}
                onClick={() => navTo("/user/account")}
              />
            </>
          ) : (
            headerButton("LOGIN", () => navTo("/auth/login"), false)
          )}
        </Box>
      </Box>

      {/* mobile */}
      <Box className="flex md:hidden justify-between h-15 w-full bg-gradient-to-r from-[#0f8ca7] to-[#0e778d]">
        {logoComponent}
        <IconButton onClick={menuBoxToggle} sx={{ width: "60px" }}>
          <Menu style={{ color: "#fff" }} />
        </IconButton>
        {showMenuBox && (
          <Box className="absolute top-[59px] w-full h-screen z-50 bg-gradient-to-r from-[#0f8ca7] to-[#0e778d]">
            <Stack
              width={"100%"}
              height={"100%"}
              justifyContent={"flex-start"}
              alignItems={"center"}
            >
              {getHeaderComponents(gameName)}
              {loggedIn
                ? headerButton(
                    "MY ACCOUNT",
                    () => navTo("/user/account"),
                    false
                  )
                : headerButton("LOGIN", () => navTo("/auth/login"), false)}
            </Stack>
          </Box>
        )}
      </Box>
    </>
  );
};
