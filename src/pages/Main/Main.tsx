import { Box } from "@mui/material";
import React from "react";
import { useNavigate } from "react-router-dom";
import { PageLayout } from "../../components";
import { GAME_NAMES } from "../../config";
import { setSelectedGame } from "../../utils";

export const Main: React.FC = () => {
  const navigate = useNavigate();

  const handleSelectGame = (gameName: GAME_NAMES) => {
    setSelectedGame(gameName);
    navigate("/game");
  };

  const portraitStyle =
    "h-[650px] cursor-pointer object-cover hover:opacity-70 transition-opacity duration-100 ease-linear w-full md:w-[calc(33.33%-0.33rem)]";

  return (
    <PageLayout>
      <Box className="flex flex-col md:flex-row gap-2">
        <Box
          className={portraitStyle}
          component="img"
          src="/images/back-altered.jpeg"
          onClick={() => {
            handleSelectGame(GAME_NAMES.ALTERED);
          }}
        />
        <Box
          className={portraitStyle}
          component="img"
          src="/images/back-sw.jpeg"
          onClick={() => {
            handleSelectGame(GAME_NAMES.STARWAR);
          }}
        />
        <Box
          className={portraitStyle}
          component="img"
          src="/images/back-keyforge.jpeg"
          onClick={() => {
            handleSelectGame(GAME_NAMES.KEYFORGE);
          }}
        />
      </Box>
    </PageLayout>
  );
};
