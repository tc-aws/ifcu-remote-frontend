import { Box, Stack } from "@mui/material";
import React from "react";
import { navTo, parseIcon, parsePlayerLevel } from "../../utils";
import { GAME_NAMES } from "../../config";

type UserProfileProps = {
  user: any;
  gameName: GAME_NAMES;
  elo: any;
} & React.HTMLAttributes<HTMLElement>;

export const UserProfile: React.FC<UserProfileProps> = (props) => {
  const { user, gameName, elo } = props;

  if (!user) {
    return <>N/A</>;
  }

  return (
    <>
      <Stack
        className="w-[100%] rounded-2xl p-4! bg-[#fff]"
        direction={"row"}
        justifyContent={"flex-start"}
        alignItems={"center"}
      >
        <Box
          className="w-[5rem] h-[5rem] rounded-full mr-4!"
          component={"img"}
          src={parseIcon(user?.icon)}
          onClick={() => navTo(`/user/profile/${user?.username}`, true)}
        />
        <Stack alignItems={"flex-end"}>
          <Box className="w-full text-2xl! text-left whitespace-nowrap overflow-hidden overflow-ellipsis">
            {user?.displayName}
          </Box>
          <Box className="w-full text-sm! text-left whitespace-nowrap overflow-hidden overflow-ellipsis text-gray-400">
            @{user?.username}
          </Box>
          <Box className="w-full text-sm! text-left whitespace-nowrap overflow-hidden overflow-ellipsis text-gray-400">
            {parsePlayerLevel(gameName, elo?.rating)}
          </Box>
        </Stack>
      </Stack>
    </>
  );
};
