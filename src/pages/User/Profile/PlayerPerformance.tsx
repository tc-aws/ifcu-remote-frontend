import { Box, Stack } from "@mui/material";
import React from "react";
import { HFlex2, WinRatePieChart } from "../../../components";

type PlayerPerformanceProps = {
  performance?: Performance;
} & React.HTMLAttributes<HTMLElement>;

interface Performance {
  all: [number, number];
  p30: [number, number];
  p60: [number, number];
}
const preprocessData = (performance?: Performance) => {
  const defaultValue = {
    all: [0, 0],
    p30: [0, 0],
    p60: [0, 0],
  };

  if (
    !performance ||
    !performance.all ||
    (!performance.all[0] && performance.all[0] != 0) ||
    (!performance.all[1] && performance.all[1] != 0) ||
    !performance.p30 ||
    (!performance.p30[0] && performance.p30[0] != 0) ||
    (!performance.p30[1] && performance.p30[1] != 0) ||
    !performance.p60 ||
    (!performance.p60[0] && performance.p60[0] != 0) ||
    (!performance.p60[1] && performance.p60[1] != 0)
  ) {
    return defaultValue;
  }

  return performance;
};

const calWinRate = (win: number, loss: number) => {
  let res = 0;
  if (win + loss <= 0) {
    return res;
  } else {
    res = (win / (win + loss)) * 100;
  }
  return res.toFixed(0);
};

const component = (name: string, win: number, loss: number) => {
  return (
    <Stack className="flex-row! justify-between items-center rounded-2xl bg-[#fafafa] pl-4 mt-4">
      <Box>
        <Box>{name}</Box>
        <HFlex2 spacing={2}>
          <Box color={"#0f8ca7"}>{win}</Box>
          <Box>/</Box>
          <Box color={"#c22b11"}>{loss}</Box>
        </HFlex2>
      </Box>
      <WinRatePieChart winRate={calWinRate(win, loss)} />
    </Stack>
  );
};

export const PlayerPerformance: React.FC<PlayerPerformanceProps> = (props) => {
  let { performance } = props;
  const { all, p30, p60 } = preprocessData(performance);
  return (
    <Box className="w-full md:w-[calc(40%-0.5rem)]! bg-[#fff] p-4 rounded-2xl">
      <Box className="font-bold">PLAYER PERFORMANCE</Box>
      <Stack width={"100%"}>
        {component("ALL TIME", all[0], all[1])}
        {component("PAST 30 DAYS", p30[0], p30[1])}
        {component("PAST 60 DAYS", p60[0], p60[1])}
      </Stack>
    </Box>
  );
};
