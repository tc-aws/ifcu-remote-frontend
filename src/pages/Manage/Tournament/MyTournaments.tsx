import { ControlPoint } from "@mui/icons-material";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  FormContainer,
  FormLayout,
  PageLayout,
  Paginator,
  ResponsiveButton,
  TabPage,
  ToolBar,
  TournamentRecords,
} from "../../../components";
import { TOURNAMENT_STATUS, VIEW_MODE } from "../../../config";
import { getSelectedGame, navTo, postReq2 } from "../../../utils";

export const MyTournaments: React.FC = () => {
  const dispatch = useDispatch();
  const gameName = getSelectedGame();

  const [currentView, setCurrentView] = useState(TOURNAMENT_STATUS.CREATED);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [records, setRecords] = useState([]);
  const [usersInfo, setUsersInfo] = useState([]);
  const [viewMode, setViewMode] = useState(VIEW_MODE.VIEW_ONLY);

  const getTournament = async () => {
    await postReq2(
      {
        path: "/tournament/get/created",
        data: {
          gameName: gameName,
          status: currentView,
          paginator: {
            page: currentPage,
            limit: 10,
          },
        },
      },
      dispatch
    ).then((res) => {
      const { payload, totalPages } = res.data;
      const { records, usersInfo } = payload;
      setRecords(records);
      setUsersInfo(usersInfo);
      setTotalPages(totalPages);
    });
  };

  const createTournament = async () => {
    await postReq2(
      {
        path: "/tournament/create",
        data: {
          gameName,
        },
      },
      dispatch
    ).then((res) => {
      navTo(`/manage/tournament/edit/${res.data.tournamentId}`, true);
    });
  };

  useEffect(() => {
    const fetchData = async () => {
      await getTournament();

      setViewMode(
        {
          [TOURNAMENT_STATUS.CREATED]: VIEW_MODE.VIEW_CREATED,
          [TOURNAMENT_STATUS.STARTED]: VIEW_MODE.VIEW_STARTED,
          [TOURNAMENT_STATUS.FINISHED]: VIEW_MODE.VIEW_FINISHED,
        }[currentView]
      );
    };
    fetchData();
  }, [currentPage, currentView]);

  return (
    <PageLayout>
      <FormLayout>
        <FormContainer>
          <ToolBar text={"MANAGE TOURNAMENT"}>
            <ResponsiveButton
              text="CREATE TOURNAMENT"
              icon={<ControlPoint />}
              onClick={() => createTournament()}
            />
          </ToolBar>
        </FormContainer>
        <FormContainer disableDivider>
          <TabPage
            tabPageData={[
              {
                id: TOURNAMENT_STATUS.CREATED,
                name: TOURNAMENT_STATUS.CREATED,
                action: async () => {
                  setCurrentView(TOURNAMENT_STATUS.CREATED);
                  setCurrentPage(1);
                },
              },
              {
                id: TOURNAMENT_STATUS.STARTED,
                name: TOURNAMENT_STATUS.STARTED,
                action: async () => {
                  setCurrentView(TOURNAMENT_STATUS.STARTED);
                  setCurrentPage(1);
                },
              },
              {
                id: TOURNAMENT_STATUS.FINISHED,
                name: TOURNAMENT_STATUS.FINISHED,
                action: async () => {
                  setCurrentView(TOURNAMENT_STATUS.FINISHED);
                  setCurrentPage(1);
                },
              },
            ]}
          />
          <TournamentRecords
            records={records}
            usersInfo={usersInfo}
            viewMode={viewMode}
          />
          <Paginator
            currentPage={currentPage}
            totalPages={totalPages}
            handlePageChange={(page) => setCurrentPage(page)}
          />
        </FormContainer>
      </FormLayout>
    </PageLayout>
  );
};
