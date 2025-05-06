import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  FormContainer,
  FormLayout,
  FormTitle,
  MatchesRecords,
  PageLayout,
  TabPage,
  Paginator,
} from "../../components";
import { getSelectedGame, postReq2 } from "../../utils";

export const Matches: React.FC = () => {
  const gameName = getSelectedGame();

  const dispatch = useDispatch();

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [records, setRecords] = useState([]);
  const [usersInfo, setUsersInfo] = useState([]);

  const handleGet = async () => {
    await postReq2(
      {
        path: "/tournament/get/matches",
        data: {
          gameName,
          paginator: {
            page: currentPage,
            limit: 10,
          },
        },
      },
      dispatch
    ).then((res) => {
      const {
        payload: { records, usersInfo },
        totalPages,
      } = res.data;
      setTotalPages(totalPages);
      setRecords(records);
      setUsersInfo(usersInfo);
    });
  };

  useEffect(() => {
    handleGet();
  }, [currentPage]);

  return (
    <PageLayout>
      <FormLayout>
        <FormContainer>
          <FormTitle>MATCHES</FormTitle>
        </FormContainer>
        <FormContainer disableDivider>
          <TabPage
            tabPageData={[
              {
                id: "PAST",
                name: "PAST",
                action: async () => {},
              },
            ]}
          />
          <MatchesRecords records={records} usersInfo={usersInfo} />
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
