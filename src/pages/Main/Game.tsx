import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  Carousel,
  FormContainer,
  MatchesRecords,
  PageLayout,
  ToolBar,
  VFlex,
} from "../../components";
import { RankingRecords } from "../../components/Records/RankingRecords";
import { getSelectedGame, navTo, parseImage, postReq2 } from "../../utils";

export const Game: React.FC = () => {
  const gameName = getSelectedGame();
  const dispatch = useDispatch();

  const [matchesData, setMatchesData] = useState<any>([]);
  const [rankingData, setRankingData] = useState<any>([]);
  const [usersInfo, setUsersInfo] = useState<any>([]);

  const handleGet = async () => {
    await postReq2(
      {
        path: "/game/get/public",
        data: {
          gameName,
        },
      },
      dispatch
    ).then((res) => {
      if (res.data) {
        setMatchesData(res.data.matches);
        setRankingData(res.data.ranking);
        setUsersInfo(res.data.usersInfo);
      }
    });
  };

  useEffect(() => {
    handleGet();
  }, []);

  return (
    <PageLayout>
      <VFlex>
        <Box className="w-full mb-4">
          {/* <Banner /> */}
          <Carousel
            data={[
              {
                imgUrl: parseImage("GAME/OP.png"),
                action: () => {
                  navTo("/auth/register-merchant", true);
                },
              },
              {
                imgUrl: parseImage("GAME/SWU.png"),
              },
              {
                imgUrl: parseImage("GAME/UA.png"),
              },
            ]}
          />
        </Box>
        <Box className="w-full flex flex-wrap gap-4 items-start">
          <Box className="w-full md:w-[calc(50%-0.5rem)]">
            <FormContainer>
              <ToolBar text={<b>MATCHES</b>} />
              <Box className="pt-4">
                <MatchesRecords records={matchesData} usersInfo={usersInfo} />
              </Box>
            </FormContainer>
          </Box>

          <Box className="w-full md:w-[calc(50%-0.5rem)]">
            <FormContainer>
              <ToolBar text={<b>RANKING</b>} />
              <Box className="pt-4">
                <RankingRecords records={rankingData} usersInfo={usersInfo} />
              </Box>
            </FormContainer>
          </Box>
        </Box>
      </VFlex>
    </PageLayout>
  );
};
