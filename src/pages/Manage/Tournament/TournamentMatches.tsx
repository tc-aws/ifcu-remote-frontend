import { CheckCircleOutline, KeyboardTab } from "@mui/icons-material";
import { Box } from "@mui/material";
import React from "react";
import { useDispatch } from "react-redux";
import {
  FormNameList,
  HFlex,
  PlayerCardLite,
  ResponsiveButton,
  ToolBar,
} from "../../../components";
import { mapUsers, postReq2 } from "../../../utils";
import { VIEW_MODE } from "../../../config";

type TournamentMatchesProps = {
  formikTournament: any;
  tournamentStarted: boolean;
  usersInfo: any;
  viewMode: VIEW_MODE;
};

export const TournamentMatches: React.FC<TournamentMatchesProps> = (props) => {
  const dispatch = useDispatch();

  const { formikTournament, usersInfo, viewMode } = props;

  const { matchList, rounds, maxRounds } = formikTournament.values;

  const groupedMatchList = rounds.reduce((acc: any, _: any, idx: number) => {
    acc.push(matchList.filter((match: any) => match.round === idx));
    return acc;
  }, []);

  const setWinner = async (matchIdx: number, playerIdx: number) => {
    await postReq2(
      {
        path: "/tournament/update-winner",
        data: {
          tournamentId: formikTournament.values.tournamentId,
          matchIndex: matchIdx,
          playerIndex: playerIdx,
        },
      },
      dispatch
    ).then(async (res) => {
      const { ranking, matchList } = res.data;
      await formikTournament.setFieldValue("ranking", ranking);
      await formikTournament.setFieldValue("matchList", matchList);
    });
  };

  const finishRound = async () => {
    await postReq2(
      {
        path: "/tournament/finish-round",
        data: {
          tournamentId: formikTournament.values.tournamentId,
        },
      },
      dispatch
    ).then(async (res) => {
      const { ranking, rounds, matchList } = res.data;
      await formikTournament.setFieldValue("rounds", rounds);
      await formikTournament.setFieldValue("ranking", ranking);
      await formikTournament.setFieldValue("matchList", matchList);
    });
  };

  const nextRound = async () => {
    await postReq2(
      {
        path: "/tournament/gen-next-round",
        data: {
          tournamentId: formikTournament.values.tournamentId,
        },
      },
      dispatch
    ).then(async (res) => {
      const { rounds, matchList, ranking } = res.data;
      await formikTournament.setFieldValue("rounds", rounds);
      await formikTournament.setFieldValue("matchList", matchList);
      await formikTournament.setFieldValue("ranking", ranking);
    });
  };

  const viewOnly = viewMode === VIEW_MODE.VIEW_ONLY;

  // ===== Utils =====
  const getOperationButton = (roundIdx: number) => {
    if (viewMode !== VIEW_MODE.EDIT_MODE) {
      return null;
    }

    if (false === rounds[roundIdx]) {
      return (
        <ResponsiveButton
          text="FINISH ROUND"
          onClick={finishRound}
          icon={<CheckCircleOutline />}
        />
      );
    }

    if (roundIdx === maxRounds - 1) {
      return (
        <ResponsiveButton
          disabled
          variant="outlined"
          text={"TOURNAMENT FINISHED"}
        />
      );
    }

    if (rounds.length - 1 == roundIdx) {
      return (
        <ResponsiveButton
          text="NEXT ROUND"
          onClick={nextRound}
          icon={<KeyboardTab />}
        />
      );
    }
  };

  return (
    <Box>
      {groupedMatchList.map((matches: any, roundIdx: number) => (
        <Box className="pb-4" key={roundIdx}>
          <ToolBar className="py-2" text={`ROUND ${roundIdx + 1}`}>
            {getOperationButton(roundIdx)}
          </ToolBar>
          <FormNameList>
            {matches.map((match: any) => {
              const matchIdx = match.index;
              const matchRound = match.round;
              const p1 = match.players[0];
              const p2 = match.players[1];
              return (
                <HFlex spacing={1} key={matchIdx}>
                  <PlayerCardLite
                    reversed
                    selected={p1.winner}
                    player={mapUsers(usersInfo, p1.username)}
                    handleClick={() => setWinner(matchIdx, 0)}
                    disabled={rounds[matchRound] || viewOnly}
                    winner={p1.winner}
                  />

                  {p2 ? (
                    <>
                      <Box className="w-[30px] text-center">VS</Box>
                      <PlayerCardLite
                        selected={p2.winner}
                        player={mapUsers(usersInfo, p2.username)}
                        handleClick={() => setWinner(matchIdx, 1)}
                        disabled={rounds[matchRound] || viewOnly}
                        winner={p2.winner}
                      />
                    </>
                  ) : (
                    <>
                      <Box className="w-[30px] text-center">BW</Box>
                      <Box className="w-[calc(50%-0.5rem)]" />
                    </>
                  )}
                </HFlex>
              );
            })}
          </FormNameList>
        </Box>
      ))}
    </Box>
  );
};
