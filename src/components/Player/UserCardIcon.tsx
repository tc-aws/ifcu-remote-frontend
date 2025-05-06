import { Box, Tooltip } from "@mui/material";
import React from "react";
import { navTo, parseIcon } from "../../utils";
import { SimpleUserType } from "../../config";

type UserCardIconProps = {
  user: SimpleUserType;
} & React.HTMLAttributes<HTMLElement>;

export const UserCardIcon: React.FC<UserCardIconProps> = (props) => {
  const { user, className } = props;
  return (
    <Tooltip title={user?.displayName}>
      <Box
        className={className}
        sx={{
          minWidth: "2rem",
          minHeight: "2rem",
          maxWidth: "2rem",
          maxHeight: "2rem",
          cursor: "pointer",
          border: "2px solid #fafafa",
          borderRadius: "100%",
          backgroundColor: "#eee",
        }}
        component={"img"}
        src={parseIcon(user?.icon)}
        onClick={() => navTo(`/user/profile/${user?.username}`, true)}
      />
    </Tooltip>
  );
};
