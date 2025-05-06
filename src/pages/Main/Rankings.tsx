import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  FormContainer,
  FormLayout,
  FormTitle,
  PageLayout,
  Paginator,
  RankingRecords,
  TabPage,
} from "../../components";
import { EVENT_FORMAT } from "../../config";
import { getSelectedGame, postReq2 } from "../../utils";

export const Rankings: React.FC = () => {
  const dispatch = useDispatch();
  const gameName = getSelectedGame();

  const [currentView, setCurrentView] = useState("TOTAL");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [records, setRecords] = useState([]);
  const [usersInfo, setUsersInfo] = useState([]);

  const tabPageData = [
    "TOTAL",
    ...Object.values(EVENT_FORMAT[gameName]).filter(
      (name) => name != EVENT_FORMAT[gameName].OTHERS
    ),
  ].map((efName) => {
    return {
      id: efName,
      name: efName,
      action: async () => {
        setCurrentView(efName);
        setCurrentPage(1);
      },
    };
  });

  const handleGet = async () => {
    await postReq2(
      {
        path: "/ranking/get",
        data: {
          gameName,
          eventFormat: currentView,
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
      setTotalPages(totalPages);
      setRecords(records);
      setUsersInfo(usersInfo);
    });
  };

  useEffect(() => {
    const fetchData = async () => {
      await handleGet();
    };
    fetchData();
  }, [currentView, currentPage]);

  return (
    <PageLayout>
      <FormLayout>
        <FormContainer>
          <FormTitle>ELO RANKING</FormTitle>
        </FormContainer>
        <FormContainer disableDivider>
          <TabPage tabPageData={tabPageData} />
          <RankingRecords records={records} usersInfo={usersInfo} />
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
