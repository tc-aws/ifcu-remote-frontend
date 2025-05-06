import { Box } from "@mui/material";
import React from "react";
import { mapUsers } from "../../utils";
import { HFlex, VFlex } from "../Flex";
import { NoRecord } from "../NotAvailable";
import { UserCardInline } from "../Player";

type RankingRecordsProps = {
  records?: Array<{
    tournamentId: string;
    tournamentName: string;
    tournamentDate: string;
    topDeck: [string, string];
  }>;
  usersInfo?: any;
};

export const RankingRecords: React.FC<RankingRecordsProps> = (props) => {
  const { records, usersInfo } = props;

  return (
    <>
      <VFlex spacing={2} addDivider>
        {records && records.length > 0 ? (
          records.map((item: any, index: number) => {
            const user = mapUsers(usersInfo, item.username);
            return (
              <HFlex justifyContent={"space-between"} key={index}>
                <HFlex justifyContent={"flex-start"}>
                  <Box className="w-[30px]">{index + 1}</Box>
                  <UserCardInline user={user} />
                </HFlex>
                <Box>{item.elo.toFixed(0)}</Box>
              </HFlex>
            );
          })
        ) : (
          <NoRecord />
        )}
      </VFlex>
    </>
  );
};
