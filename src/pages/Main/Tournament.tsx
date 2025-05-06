import { FormatListBulleted } from "@mui/icons-material";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  FormContainer,
  FormLayout,
  FormTitle,
  PageLayout,
  Paginator,
  ResponsiveButton,
  TabPage,
  ToolBar,
  TournamentRecords
} from "../../components";
import { USER_ROLE, VIEW_MODE } from "../../config";
import { getSelectedGame, getUser, navTo, postReq2 } from "../../utils";

enum CURRENT_VIEW {
  PAST = "PAST",
  ON_GOING = "ON_GOING",
  UP_COMING = "UP_COMING",
}
export const Tournament: React.FC = () => {
  const dispatch = useDispatch();
  const gameName = getSelectedGame();

  const user = getUser();
  const isMerchant = user.is(USER_ROLE.MERCHANT);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [currentView, setCurrentView] = useState(CURRENT_VIEW.PAST);
  const [records, setRecords] = useState([]);
  const [usersInfo, setUsersInfo] = useState([]);

  const [viewMode, setViewMode] = useState(VIEW_MODE.VIEW_PAST);

  const handleGet = async () => {
    await postReq2(
      {
        path:
          currentView === CURRENT_VIEW.PAST
            ? "/tournament/get/past"
            : currentView === CURRENT_VIEW.ON_GOING
            ? "/tournament/get/on-going"
            : "/tournament/get/up-coming",
        data: {
          gameName,
          paginator: {
            page: currentPage,
            limit: 10,
          },
        },
      },
      dispatch
    ).then(async (res) => {
      const { data, totalPages } = res.data;
      setRecords(data.records);
      setUsersInfo(data.usersInfo);
      setTotalPages(totalPages);
    });
  };

  useEffect(() => {
    const fetchData = async () => {
      await handleGet();
    };
    fetchData();

    const viewMap = {
      [CURRENT_VIEW.PAST]: VIEW_MODE.VIEW_PAST,
      [CURRENT_VIEW.ON_GOING]: VIEW_MODE.VIEW_ON_GOING,
      [CURRENT_VIEW.UP_COMING]: VIEW_MODE.VIEW_UP_COMING,
    };
    
    setViewMode(viewMap[currentView]);
  
  }, [currentView, currentPage]);

  return (
    <PageLayout>
      <FormLayout>
        <FormContainer>
          <FormTitle>TOURNAMENT</FormTitle>
        </FormContainer>
        {isMerchant && (
          <FormContainer>
            <ToolBar text="MY TOURNAMENT">
              <ResponsiveButton
                text="MANAGE"
                icon={<FormatListBulleted />}
                onClick={() => navTo("/manage/tournament", true)}
              />
            </ToolBar>
          </FormContainer>
        )}
        <FormContainer disableDivider>
          <TabPage
            tabPageData={[
              {
                id: CURRENT_VIEW.PAST,
                name: "PAST",
                action: async () => {
                  setCurrentView(CURRENT_VIEW.PAST);
                  setCurrentPage(1);
                },
              },
              {
                id: CURRENT_VIEW.ON_GOING,
                name: "ON GOING",
                action: async () => {
                  setCurrentView(CURRENT_VIEW.ON_GOING);
                  setCurrentPage(1);
                },
              },
              {
                id: CURRENT_VIEW.UP_COMING,
                name: "UP COMING",
                action: async () => {
                  setCurrentView(CURRENT_VIEW.UP_COMING);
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
