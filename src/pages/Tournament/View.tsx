import { Button } from "@mui/material";
import dayjs from "dayjs";
import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import * as yup from "yup";
import {
  AccordionContainer,
  FormContainer,
  FormLayout,
  PageLayout,
  ToolBar,
} from "../../components";
import {
  EVENT_FORMAT,
  GAME_NAMES,
  TOURNAMENT_STATUS,
  USER_ROLE,
  VIEW_MODE,
} from "../../config";
import { setPageAlert } from "../../state/pageAlertSlice";
import { getUser, navTo, postReq2, timeoutReload } from "../../utils";
import {
  TournamentInfo,
  TournamentMatches,
  TournamentPlayers,
  TournamentRanking,
} from "../Manage";

export const View: React.FC = () => {
  const dispatch = useDispatch();

  const user = getUser();

  const { tournamentId } = useParams();

  const [usersInfo, setUsersInfo] = useState([]);

  const getTournamentInfo = async () => {
    await postReq2(
      {
        path: "/tournament/get/public",
        data: {
          tournamentId,
        },
      },
      dispatch
    ).then(async (res) => {
      const {
        tournamentName,
        tournamentDate,
        status,
        gameName,
        eventFormat,
        playerPool,
        pendingPool,
        maxRounds,
        rounds,
        matchList,
        ranking,
        usersInfo,
      } = res.data;

      setUsersInfo(usersInfo);

      await formikTournament.setFieldValue("tournamentId", tournamentId);
      await formikTournament.setFieldValue("tournamentName", tournamentName);
      await formikTournament.setFieldValue(
        "tournamentDate",
        dayjs(tournamentDate)
      );
      await formikTournament.setFieldValue("status", status);
      await formikTournament.setFieldValue("gameName", gameName);
      await formikTournament.setFieldValue("eventFormat", eventFormat);
      await formikTournament.setFieldValue(
        "eventFormatOptions",
        Object.values(EVENT_FORMAT[gameName as GAME_NAMES])
      );
      await formikTournament.setFieldValue("playerPool", playerPool);
      await formikTournament.setFieldValue("pendingPool", pendingPool);
      await formikTournament.setFieldValue("maxRounds", maxRounds);
      await formikTournament.setFieldValue("rounds", rounds);
      await formikTournament.setFieldValue("matchList", matchList);
      await formikTournament.setFieldValue("ranking", ranking);
    });
  };

  const formikTournament = useFormik({
    initialValues: {
      tournamentId: "",
      tournamentName: "",
      tournamentDate: dayjs(),
      status: TOURNAMENT_STATUS.FINISHED,
      gameName: "",
      eventFormat: "",
      eventFormatOptions: [],
      playerPool: [],
      selectedPlayerPool: [],
      pendingPool: [],
      selectedPendingPool: [],
      maxRounds: 0,
      rounds: [],
      matchList: [],
      ranking: [],
    },
    validationSchema: yup.object({
      tournamentName: yup.string().required("Tournament name is required"),
      tournamentDate: yup.date().required("Tournament date is required"),
    }),
    onSubmit: async () => {},
  });

  useEffect(() => {
    const fetchData = async () => {
      await getTournamentInfo();
    };
    fetchData();
  }, []);

  // pre-processing
  const tournamentStarted = [
    TOURNAMENT_STATUS.FINISHED,
    TOURNAMENT_STATUS.STARTED,
  ].includes(formikTournament.values.status);

  const playerPoolLen = formikTournament.values.playerPool.length;

  formikTournament.values.matchList.forEach((match: any, index: number) => {
    match.index = index;
  });

  const inPending = (formikTournament.values.pendingPool as string[]).includes(
    user.username
  );

  const alreadyJoined = (
    formikTournament.values.playerPool as string[]
  ).includes(user.username);

  const joinNow = async () => {
    await postReq2(
      {
        path: "/tournament/join",
        data: {
          tournamentId,
        },
      },
      dispatch
    ).then(async (res) => {
      if (res) {
        dispatch(
          setPageAlert({
            severity: "success",
            text: "JOINED SUCCESSFULLY",
          })
        );
        timeoutReload();
      }
    });
  };

  return (
    <PageLayout>
      <FormLayout>
        {!tournamentStarted && (
          <FormContainer>
            <ToolBar text={<b>JOIN TOURNAMENT</b>}>
              {user.is(USER_ROLE.GUEST) ? (
                <Button
                  variant="contained"
                  onClick={() => {
                    navTo(`/auth/login?cb=view&tid=${tournamentId}`);
                  }}
                >
                  SIGN UP & JOIN
                </Button>
              ) : user.is(USER_ROLE.MERCHANT) ? (
                <b className="text-(--color-warning)">PLAYER ONLY</b>
              ) : inPending ? (
                <b className="text-(--color-primary)">IN WAITLIST</b>
              ) : alreadyJoined ? (
                <b className="text-(--color-primary)">JOINED SUCCESSFULLY</b>
              ) : (
                <Button variant="contained" onClick={() => joinNow()}>
                  JOIN NOW
                </Button>
              )}
            </ToolBar>
          </FormContainer>
        )}

        <FormContainer>
          <ToolBar text={<b>TOURNAMNET INFO</b>} />
          <TournamentInfo
            formikTournament={formikTournament}
            tournamentStarted={tournamentStarted}
            viewMode={VIEW_MODE.VIEW_ONLY}
          />
        </FormContainer>

        {formikTournament.values.status !== TOURNAMENT_STATUS.CREATED && (
          <>
            <FormContainer>
              <ToolBar text={<b>RANKING</b>} />
              <TournamentRanking
                ranking={formikTournament.values.ranking}
                usersInfo={usersInfo}
              />
            </FormContainer>
            <FormContainer>
              <ToolBar text={<b>MATCHES</b>} />
              <TournamentMatches
                formikTournament={formikTournament}
                tournamentStarted={tournamentStarted}
                usersInfo={usersInfo}
                viewMode={VIEW_MODE.VIEW_ONLY}
              />
            </FormContainer>
          </>
        )}

        <FormContainer>
          <AccordionContainer
            expanded={true}
            summary={<ToolBar text={<b>PLAYERS ({playerPoolLen})</b>} />}
          >
            <TournamentPlayers
              formikTournament={formikTournament}
              tournamentStarted={tournamentStarted}
              usersInfo={usersInfo}
              viewMode={VIEW_MODE.VIEW_ONLY}
            />
          </AccordionContainer>
        </FormContainer>
      </FormLayout>
    </PageLayout>
  );
};
