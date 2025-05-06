import {
  DesignServices,
  KeyboardDoubleArrowRight,
  Visibility,
} from "@mui/icons-material";
import { Box, Button } from "@mui/material";
import React from "react";
import { SimpleUserType, TOURNAMENT_STATUS, VIEW_MODE } from "../../config";
import { arrPadNull, mapUsers, navTo, parseDate } from "../../utils";
import { BatchIcon } from "../BatchIcon";
import { ButtonContainer, ResponsiveButton } from "../Buttons";
import { InlineDate } from "../Date";
import { HFlex, VFlex } from "../Flex";
import { NoRecord } from "../NotAvailable";
import { UserCardInline } from "../Player";

type TournamentRecordsProps = {
  records?: Array<{
    tournamentId: string;
    tournamentName: string;
    tournamentDate: string;
    status: TOURNAMENT_STATUS;
    host: string;
    topTier?: string[];
    restCount?: number;
  } | null>;
  usersInfo: SimpleUserType[];
  viewMode?: VIEW_MODE;
};

export const TournamentRecords: React.FC<TournamentRecordsProps> = (props) => {
  const { records, usersInfo, viewMode } = props;

  arrPadNull(records);

  return (
    <>
      {records && records.length > 0 ? (
        <VFlex spacing={2}>
          {records.map((item: any, key: number) => {
            if (!item) {
              return <Box className="flex-1" />;
            }
            const {
              tournamentId,
              tournamentName,
              eventFormat,
              tournamentDate,
              host,
              topTier,
              restCount,
            } = item;

            return (
              <VFlex key={key} className="flex-1">
                <Box className="flex justify-between items-center py-2 px-4 w-full bg-[#444] text-white rounded-t-lg">
                  <Box
                    className="text-[10pt] w-full whitespace-nowrap truncate overflow-scroll no-scrollbar cursor-pointer"
                    onClick={() => navTo(`/tournament/${tournamentId}`, true)}
                  >
                    {tournamentName} [{eventFormat}]
                  </Box>
                  <InlineDate date={parseDate(tournamentDate)} />
                </Box>

                <HFlex
                  className="shadow-(--shadow-lite) p-4 rounded-b-lg"
                  spacing={2}
                  justifyContent={"space-between"}
                >
                  <UserCardInline user={mapUsers(usersInfo, host)} />

                  {viewMode === VIEW_MODE.VIEW_CREATED ? (
                    <Button
                      onClick={() =>
                        navTo(`/manage/tournament/edit/${tournamentId}`, true)
                      }
                      endIcon={<DesignServices />}
                    >
                      EDIT
                    </Button>
                  ) : viewMode === VIEW_MODE.VIEW_STARTED ? (
                    <ResponsiveButton
                      variant={"text"}
                      text="HOST"
                      icon={<Visibility />}
                      onClick={() =>
                        navTo(`/manage/tournament/edit/${tournamentId}`, true)
                      }
                    />
                  ) : viewMode === VIEW_MODE.VIEW_FINISHED ? (
                    <ButtonContainer>
                      <ResponsiveButton
                        variant={"text"}
                        text="VIEW"
                        icon={<Visibility />}
                        onClick={() =>
                          navTo(`/tournament/${tournamentId}`, true)
                        }
                      />
                      <ResponsiveButton
                        variant={"text"}
                        text="EDIT TOP DECK"
                        icon={<DesignServices />}
                        onClick={() =>
                          navTo(`/manage/top-deck/edit/${tournamentId}`, true)
                        }
                      />
                    </ButtonContainer>
                  ) : viewMode === VIEW_MODE.VIEW_PAST ? (
                    <BatchIcon
                      usernames={topTier ?? []}
                      usersInfo={usersInfo}
                      restCount={restCount}
                    />
                  ) : viewMode === VIEW_MODE.VIEW_ON_GOING ? (
                    <Button
                      onClick={() => navTo(`/tournament/${tournamentId}`, true)}
                      endIcon={<Visibility />}
                    >
                      VIEW
                    </Button>
                  ) : viewMode === VIEW_MODE.VIEW_UP_COMING ? (
                    <Button
                      onClick={() => navTo(`/tournament/${tournamentId}`, true)}
                      endIcon={<KeyboardDoubleArrowRight />}
                    >
                      JOIN NOW
                    </Button>
                  ) : (
                    <></>
                  )}
                </HFlex>
              </VFlex>
            );
          })}
        </VFlex>
      ) : (
        <NoRecord />
      )}
    </>
  );
};
