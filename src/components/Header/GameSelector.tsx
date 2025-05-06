import { KeyboardArrowLeft, KeyboardArrowRight } from "@mui/icons-material";
import { Box, IconButton, Stack } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { GAME_NAMES } from "../../config";
import { setPageLoading } from "../../state/pageLoadingSlice";
import {
  getSelectedGame,
  navTo,
  setSelectedGame,
  timeoutReload,
} from "../../utils";
import { HFlex } from "../Flex";

const GAME_IMAGES = {
  [GAME_NAMES.ALTERED]: {
    path: "/images/game-altered.png",
    prev: GAME_NAMES.STARWAR,
    next: GAME_NAMES.KEYFORGE,
  },
  [GAME_NAMES.KEYFORGE]: {
    path: "/images/game-keyforge.png",
    prev: GAME_NAMES.ALTERED,
    next: GAME_NAMES.STARWAR,
  },
  [GAME_NAMES.STARWAR]: {
    path: "/images/game-sw.png",
    prev: GAME_NAMES.KEYFORGE,
    next: GAME_NAMES.ALTERED,
  },
};

export const GameSelector: React.FC = () => {
  const dispatch = useDispatch();

  const gameName = getSelectedGame();

  const [focusedGame, setFocusedGame] = useState<GAME_NAMES>(
    (gameName as GAME_NAMES) ?? GAME_NAMES.ALTERED
  );

  const handleChangeToPrevGame = () => {
    dispatch(setPageLoading(true));
    setFocusedGame(GAME_IMAGES[focusedGame].prev);
    timeoutReload();
  };

  const handleChangeToNextGame = () => {
    dispatch(setPageLoading(true));
    setFocusedGame(GAME_IMAGES[focusedGame].next);
    timeoutReload();
  };

  useEffect(() => {
    setSelectedGame(focusedGame);
  }, [focusedGame]);

  return (
    <Stack direction={"row"} width={"200px"} padding={"10px 0"}>
      <IconButton
        sx={{ color: "#eee" }}
        disableRipple
        onClick={handleChangeToPrevGame}
      >
        <KeyboardArrowLeft />
      </IconButton>
      <HFlex position={"relative"} width={"110px"}>
        <Box
          sx={{
            position: "absolute",
            zIndex: 1,
            left: "0",
            height: "40px",
            margin: "10px 0",
            maxWidth: "110px",
            width: "110px",
            objectFit: "contain",
            cursor: "pointer",
          }}
          component={"img"}
          src={GAME_IMAGES[focusedGame].path}
          onClick={() => navTo("/game")}
        />
      </HFlex>
      <IconButton
        disableRipple
        onClick={handleChangeToNextGame}
        sx={{ color: "#eee" }}
      >
        <KeyboardArrowRight />
      </IconButton>
    </Stack>
  );
};
