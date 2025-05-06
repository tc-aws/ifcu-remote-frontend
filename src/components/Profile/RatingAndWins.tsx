import { Box, Divider, Stack } from "@mui/material";
import React from "react";
import { GAME_NAMES } from "../../config";
import { parseImage } from "../../utils";

type RatingAndWinsProps = {
  winLossRecord: any;
  elo: { rating: number; ranking: number };
  gameName: GAME_NAMES;
} & React.HTMLAttributes<HTMLElement>;

const calWinRate = (wins: number[], losses: number[]) => {
  const w = wins && wins.reduce((a, b) => a + b, 0);
  const l = losses && losses.reduce((a, b) => a + b, 0);

  if (w === null || l === null || w + l <= 0) {
    return 0;
  }

  return ((w / (w + l)) * 100).toFixed(0);
};

export const RatingAndWins: React.FC<RatingAndWinsProps> = (props) => {
  const { winLossRecord, elo, gameName } = props;

  const winsComponent =
    winLossRecord &&
    Object.keys(winLossRecord).map((key) => (
      <Stack
        key={key}
        className="w-full justify-center items-center text-center p-1"
      >
        <Box>{key} Wins</Box>
        <Box>{winLossRecord[key].wins}</Box>
      </Stack>
    ));

  const winRate = calWinRate(
    winLossRecord && Object.values(winLossRecord).map((item: any) => item.wins),
    winLossRecord &&
      Object.values(winLossRecord).map((item: any) => item.losses)
  );

  return (
    <>
      <Stack
        className="w-full bg-[#fff] rounded-2xl"
        divider={<Divider orientation="horizontal" flexItem />}
      >
        <Stack
          direction={"row"}
          height={"100px"}
          divider={<Divider orientation="vertical" flexItem />}
        >
          {winsComponent}
        </Stack>
        <Stack
          direction={"row"}
          height={"100px"}
          divider={<Divider orientation="vertical" flexItem />}
        >
          {[
            { name: "Win Rate", value: `${winRate}%` },
            { name: "ELO Rating", value: elo?.rating?.toFixed(0) },
            { name: "ELO Ranking", value: elo?.ranking },
          ].map((item, key) => (
            <Stack
              key={key}
              className="w-full justify-center items-center text-center p-1"
            >
              <Box>{item.name}</Box>
              <Box>{item.value ?? "-"}</Box>
            </Stack>
          ))}
        </Stack>
        <Stack
          width={"100%"}
          height={"123px"}
          justifyContent={"center"}
          alignItems={"center"}
        >
          <Box
            justifyContent={"center"}
            alignItems={"center"}
            className="max-w-[70%] max-h-[70%]"
            component={"img"}
            src={
              gameName === GAME_NAMES.KEYFORGE
                ? parseImage("game-keyforge.png")
                : gameName === GAME_NAMES.ALTERED
                ? parseImage("game-altered.png")
                : parseImage("game-sw-black.png")
            }
          />
        </Stack>
      </Stack>
    </>
  );
};
