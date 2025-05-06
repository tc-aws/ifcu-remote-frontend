import { Save } from "@mui/icons-material";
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
  ResponsiveButton,
  ToolBar,
} from "../../../components";
import {
  EVENT_FORMAT,
  GAME_NAMES,
  TOURNAMENT_STATUS,
  VIEW_MODE,
} from "../../../config";
import { setPageAlert } from "../../../state/pageAlertSlice";
import { postReq2, timeoutReload } from "../../../utils";
import { TournamentInfo } from "./TournamentInfo";
import { TournamentMatches } from "./TournamentMatches";
import { TournamentPlayers } from "./TournamentPlayers";
import { TournamentRanking } from "./TournamentRanking";

export const Edit: React.FC = () => {
  const dispatch = useDispatch();

  const { tournamentId } = useParams();

  const [usersInfo, setUsersInfo] = useState([]);

  const getTournamentInfo = async () => {
    await postReq2(
      {
        path: "/tournament/get/edit",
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

  const updateTournamentInfo = async (values: any) => {
    const { tournamentName, tournamentDate, eventFormat } = values;
    return await postReq2(
      {
        path: "/tournament/update",
        data: {
          tournamentId,
          tournamentName,
          tournamentDate,
          eventFormat,
        },
      },
      dispatch
    ).then((res) => {
      if (res.data) {
        dispatch(
          setPageAlert({
            severity: "success",
            text: "UPDATED TOURNAMENT",
          })
        );
      }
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
    onSubmit: async (values) => {
      await updateTournamentInfo(values);
    },
  });

  useEffect(() => {
    const fetchData = async () => {
      await getTournamentInfo();
    };
    fetchData();
  }, []);

  // =========== started ===========
  const startTournament = async () => {
    await postReq2(
      {
        path: "/tournament/update",
        data: {
          tournamentId,
          tournamentName: formikTournament.values.tournamentName,
          tournamentDate: formikTournament.values.tournamentDate,
          eventFormat: formikTournament.values.eventFormat,
        },
      },
      dispatch
    ).then(async () => {
      await postReq2(
        {
          path: "/tournament/start",
          data: {
            tournamentId,
          },
        },
        dispatch
      ).then(() => {
        timeoutReload();
      });
      timeoutReload();
    });
  };

  // pre-processing

  const tournamentStarted = [
    TOURNAMENT_STATUS.FINISHED,
    TOURNAMENT_STATUS.STARTED,
  ].includes(formikTournament.values.status);

  const playerPoolLen = formikTournament.values.playerPool.length;

  formikTournament.values.matchList.forEach((match: any, index: number) => {
    match.index = index;
  });

  return (
    <PageLayout>
      <FormLayout>
        <FormContainer>
          <ToolBar text={<b>TOURNAMNET INFO</b>}>
            {!tournamentStarted && (
              <ResponsiveButton
                text="SAVE"
                icon={<Save />}
                onClick={() => formikTournament.handleSubmit()}
              />
            )}
          </ToolBar>
          <TournamentInfo
            formikTournament={formikTournament}
            tournamentStarted={tournamentStarted}
            viewMode={VIEW_MODE.EDIT_MODE}
          />
        </FormContainer>

        <FormContainer>
          <AccordionContainer
            expanded={true}
            summary={<ToolBar text={<b>PLAYERS ({playerPoolLen})</b>} />}
          >
            <TournamentPlayers
              formikTournament={formikTournament}
              tournamentStarted={tournamentStarted}
              usersInfo={usersInfo}
              viewMode={VIEW_MODE.EDIT_MODE}
            />
          </AccordionContainer>
        </FormContainer>

        {tournamentStarted ? (
          <>
            <FormContainer>
              <ToolBar text={<b>MATCHES</b>} />
              <TournamentMatches
                formikTournament={formikTournament}
                tournamentStarted={tournamentStarted}
                usersInfo={usersInfo}
                viewMode={VIEW_MODE.EDIT_MODE}
              />
            </FormContainer>

            <FormContainer>
              <ToolBar text={<b>RANKING</b>} />
              <TournamentRanking
                ranking={formikTournament.values.ranking}
                usersInfo={usersInfo}
              />
            </FormContainer>
          </>
        ) : (
          <FormContainer>
            <Button
              variant="outlined"
              onClick={startTournament}
              disabled={playerPoolLen < 2}
            >
              START TOURNAMENT {playerPoolLen < 2 ? "(MIN 2 PLAYER)" : ""}
            </Button>
          </FormContainer>
        )}
      </FormLayout>
    </PageLayout>
  );
};
