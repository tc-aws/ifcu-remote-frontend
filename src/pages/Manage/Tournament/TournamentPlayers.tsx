import {
  Clear,
  DoneAll,
  PersonAddAlt1,
  PersonRemove,
} from "@mui/icons-material";
import React from "react";
import { useDispatch } from "react-redux";
import {
  FormNameList,
  PlayerCardLite,
  ResponsiveButton,
  ToolBar,
} from "../../../components";
import { mapUsers, postReq2 } from "../../../utils";
import { VIEW_MODE } from "../../../config";

type TournamentPlayersProps = {
  formikTournament: any;
  tournamentStarted: boolean;
  usersInfo: any;
  viewMode: VIEW_MODE;
};

export const TournamentPlayers: React.FC<TournamentPlayersProps> = (props) => {
  const dispatch = useDispatch();

  const { formikTournament, tournamentStarted, usersInfo, viewMode } = props;

  const disabled = tournamentStarted || viewMode === VIEW_MODE.VIEW_ONLY;

  const selectPendingPlayer = async (pendingPlayer: string | number) => {
    if (typeof pendingPlayer === "string") {
      let newArr = [];

      const pool: string[] = formikTournament.values.selectedPendingPool;

      if (pool.includes(pendingPlayer)) {
        newArr = pool.filter((item) => item != pendingPlayer);
      } else {
        newArr = [...pool, pendingPlayer];
      }

      await formikTournament.setFieldValue("selectedPendingPool", newArr);
    } else {
      await formikTournament.setFieldValue(
        "selectedPendingPool",
        pendingPlayer === 1 ? formikTournament.values.pendingPool : []
      );
    }
  };

  const acceptPendingPlayer = async () => {
    await postReq2(
      {
        path: "/tournament/accept-player",
        data: {
          tournamentId: formikTournament.values.tournamentId,
          players: formikTournament.values.selectedPendingPool,
        },
      },
      dispatch
    ).then(async (res) => {
      await formikTournament.setFieldValue("selectedPendingPool", []);
      await formikTournament.setFieldValue("selectedPlayerPool", []);
      await formikTournament.setFieldValue("pendingPool", res.data.pendingPool);
      await formikTournament.setFieldValue("playerPool", res.data.playerPool);
    });
  };

  const rejectPendingPlayer = async () => {
    await postReq2(
      {
        path: "/tournament/reject-player",
        data: {
          tournamentId: formikTournament.values.tournamentId,
          players: formikTournament.values.selectedPendingPool,
        },
      },
      dispatch
    ).then(async (res) => {
      await formikTournament.setFieldValue("selectedPendingPool", []);
      await formikTournament.setFieldValue("pendingPool", res.data.pendingPool);
    });
  };

  const selectJoinedPlayer = async (joinedPlayer: string | number) => {
    if (typeof joinedPlayer === "string") {
      let newArr = [];

      const pool: string[] = formikTournament.values.selectedPlayerPool;

      if (pool.includes(joinedPlayer)) {
        newArr = pool.filter((item) => item != joinedPlayer);
      } else {
        newArr = [...pool, joinedPlayer];
      }

      await formikTournament.setFieldValue("selectedPlayerPool", newArr);
    } else {
      await formikTournament.setFieldValue(
        "selectedPlayerPool",
        joinedPlayer === 1 ? formikTournament.values.playerPool : []
      );
    }
  };

  const removeJoinedPlayer = async () => {
    await postReq2(
      {
        path: "/tournament/remove-player",
        data: {
          tournamentId: formikTournament.values.tournamentId,
          players: formikTournament.values.selectedPlayerPool,
        },
      },
      dispatch
    ).then(async (res) => {
      await formikTournament.setFieldValue("selectedPlayerPool", []);
      await formikTournament.setFieldValue("playerPool", res.data.playerPool);
    });
  };

  const pendingPool = formikTournament.values.pendingPool;
  const pendingPoolLen = pendingPool.length;

  const selectedPendingPool = formikTournament.values.selectedPendingPool;
  const selectedPendingPoolLen = selectedPendingPool.length;

  const playerPool = formikTournament.values.playerPool;
  const playerPoolLen = playerPool.length;

  const selectedPlayerPool = formikTournament.values.selectedPlayerPool;
  const selectedPlayerPoolLen = selectedPlayerPool.length;

  return (
    <>
      {pendingPoolLen > 0 && !tournamentStarted && (
        <>
          <ToolBar className="py-2" text={`PENDING LIST (${pendingPoolLen})`}>
            {!disabled && (
              <>
                {selectedPendingPoolLen > 0 && (
                  <>
                    <ResponsiveButton
                      text={"REJECT"}
                      color="warning"
                      icon={<PersonRemove />}
                      onClick={rejectPendingPlayer}
                    />
                    <ResponsiveButton
                      text={"ACCEPT"}
                      icon={<PersonAddAlt1 />}
                      onClick={acceptPendingPlayer}
                    />
                  </>
                )}

                {selectedPendingPoolLen < pendingPoolLen ? (
                  <ResponsiveButton
                    text={"SELECT ALL"}
                    icon={<DoneAll />}
                    onClick={() => selectPendingPlayer(1)}
                  />
                ) : (
                  <ResponsiveButton
                    text={"UNSELECT ALL"}
                    icon={<Clear />}
                    onClick={() => selectPendingPlayer(0)}
                  />
                )}
              </>
            )}
          </ToolBar>

          <FormNameList>
            {pendingPool.map((username: any, idx: number) => (
              <PlayerCardLite
                key={idx}
                player={mapUsers(usersInfo, username)}
                handleClick={() => selectPendingPlayer(username)}
                selected={selectedPendingPool.includes(username)}
                disabled={disabled}
              />
            ))}
          </FormNameList>
        </>
      )}

      {playerPoolLen > 0 && (
        <>
          {!tournamentStarted && (
            <ToolBar
              className="pt-8 py-2"
              text={`JOINED PLAYER (${playerPoolLen})`}
            >
              {!disabled && (
                <>
                  {selectedPlayerPoolLen > 0 && (
                    <ResponsiveButton
                      text={"REMOVE"}
                      color={"warning"}
                      icon={<PersonRemove />}
                      onClick={removeJoinedPlayer}
                    />
                  )}
                  {selectedPlayerPoolLen < playerPoolLen ? (
                    <ResponsiveButton
                      text={"SELECT ALL"}
                      icon={<DoneAll />}
                      onClick={() => selectJoinedPlayer(1)}
                    />
                  ) : (
                    <ResponsiveButton
                      text={"UNSELECT ALL"}
                      icon={<Clear />}
                      onClick={() => selectJoinedPlayer(0)}
                    />
                  )}
                </>
              )}
            </ToolBar>
          )}

          <FormNameList>
            {playerPool.map((player: any, idx: number) => (
              <PlayerCardLite
                key={idx}
                player={mapUsers(usersInfo, player)}
                selected={selectedPlayerPool.includes(player)}
                handleClick={() => selectJoinedPlayer(player)}
                disabled={disabled}
              />
            ))}
          </FormNameList>
        </>
      )}
    </>
  );
};
