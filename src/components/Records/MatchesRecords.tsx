import { Box } from "@mui/material";
import React from "react";
import { mapUsers, navTo, parseDate } from "../../utils";
import { HFlex, VFlex } from "../Flex";
import { UserCardInline } from "../Player";
import { InlineDate } from "../Date";

type MatchesRecordsProps = {
  records?: Array<{
    tournamentId: string;
    tournamentName: string;
    tournamentDate: string;
    topDeck: [string, string];
  }>;
  usersInfo?: any;
};

export const MatchesRecords: React.FC<MatchesRecordsProps> = (props) => {
  const { records, usersInfo } = props;

  return (
    <>
      {records && (
        <VFlex spacing={2}>
          {records.map((item: any, key: number) => {
            const {
              tournamentId,
              tournamentName,
              eventFormat,
              tournamentDate,
              topDeck,
            } = item;
            const p1 = topDeck.players[0];
            const p2 = topDeck.players[1];

            return (
              <VFlex key={key}>
                <Box className="flex justify-between items-center py-2 px-4 w-full bg-[#444] text-white rounded-t-lg">
                  <Box
                    className="text-[10pt] w-full whitespace-nowrap truncate overflow-scroll no-scrollbar cursor-pointer"
                    onClick={() => navTo(`/tournament/match/${tournamentId}`, true)}
                  >
                    {tournamentName} [{eventFormat}]
                  </Box>
                  <InlineDate date={parseDate(tournamentDate)} />
                </Box>

                <HFlex
                  className="shadow-(--shadow-lite) p-4 rounded-b-lg"
                  spacing={2}
                  justifyContent={"center"}
                >
                  <UserCardInline
                    reversed
                    user={mapUsers(usersInfo, p1.username)}
                    onClick={() => navTo(`/user/profile/${p1.username}`, true)}
                  />
                  <Box>{p1.winner ? "1:0" : "0:1"}</Box>
                  <UserCardInline
                    user={mapUsers(usersInfo, p2.username)}
                    onClick={() => navTo(`/user/profile/${p2.username}`, true)}
                  />
                </HFlex>
              </VFlex>
            );
          })}
        </VFlex>
      )}
    </>
  );
};
