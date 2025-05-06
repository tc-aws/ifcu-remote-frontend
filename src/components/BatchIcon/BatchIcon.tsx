import { Box } from "@mui/material";
import React from "react";
import { SimpleUserType } from "../../config";
import { HeadCount, UserCardIcon } from "../Player";
import { mapUsers } from "../../utils";

type BatchIconProps = {
  usernames: string[];
  usersInfo: SimpleUserType[];
  restCount?: number;
};

export const BatchIcon: React.FC<BatchIconProps> = (props) => {
  const { usernames, usersInfo, restCount } = props;
  const reversed = [...usernames].reverse();
  return (
    <Box className="w-full flex flex-row-reverse">
      {restCount && restCount > 0 ? (
        <HeadCount className="relative ml-[-7px]" num={`+${restCount ?? 1}`} />
      ) : (
        ""
      )}
      {reversed.map((username: string, index: number) => {
        return (
          <UserCardIcon
            key={index}
            className={`relative ml-[-7px]`}
            user={mapUsers(usersInfo, username)}
          />
        );
      })}
    </Box>
  );
};
