import { Box } from "@mui/material";
import React from "react";
import { HFlex, UserCardInline } from "../../../components";
import { mapUsers } from "../../../utils";

type TournamentRankingProps = {
  ranking: any;
  usersInfo: any;
};

export const TournamentRanking: React.FC<TournamentRankingProps> = (props) => {
  const { ranking, usersInfo } = props;
  return (
    <Box className="py-2 px-0">
      <HFlex className="justify-between mb-2">
        <Box className="min-w-[52px] text-left mr-4">INDEX</Box>
        <Box className="w-full">PLAYER</Box>
        <Box className="w-[100px] md:w-full text-center">W-L</Box>
        <Box className="w-[100px] md:w-full text-right">OMW</Box>
      </HFlex>
      {ranking.map((item: any, index: number) => {
        return (
          <HFlex className="justify-between mb-2" key={item.username}>
            <Box className="min-w-[50px] text-center mr-4">{index + 1}</Box>
            <Box className="w-full">
              <UserCardInline user={mapUsers(usersInfo, item.username)} />
            </Box>
            <Box className="w-[100px] md:w-full text-center">
              {item.win}-{item.lose}
            </Box>
            <Box className="w-[100px] md:w-full text-right">{item.omw}</Box>
          </HFlex>
        );
      })}
    </Box>
  );
};
