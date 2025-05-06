import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { PageLayout } from "../../../components";
import { getSelectedGame, postReq2 } from "../../../utils";
import {
  InfoAndWins,
  MatchResults,
  PerformanceCharts,
  PlayerPerformance,
} from "./";
import { setPageLoading } from "../../../state/pageLoadingSlice";

export const Profile: React.FC = () => {
  const { username } = useParams();

  const gameName = getSelectedGame();

  const [profile, setProfile] = useState<any>({});

  const dispatch = useDispatch();

  const getUserProfile = async () => {
    await postReq2(
      {
        path: "/user/get/profile",
        data: {
          username,
          gameName,
        },
      },
      dispatch
    ).then((res) => {
      setProfile(res.data);
    });
  };

  useEffect(() => {
    dispatch(setPageLoading(true));

    const fetchData = async () => {
      await getUserProfile();
    };
    fetchData();
  }, []);

  const user = {
    username: profile.username,
    displayName: profile.displayName,
    icon: profile.icon,
  };

  return (
    <PageLayout>
      <Box className="h-min w-full flex flex-wrap gap-4">
        <InfoAndWins
          user={user}
          winLossRecord={profile.winLossRecord}
          elo={profile.elo}
          gameName={gameName}
        />
        <MatchResults
          records={profile.matchesRecords}
          usersInfo={profile.usersInfo}
        />
        <PlayerPerformance performance={profile.performance} />
        <PerformanceCharts data={profile.chart} />
      </Box>
    </PageLayout>
  );
};
