import { Box, Stack } from "@mui/material";
import React from "react";
import { navTo, parseIcon } from "../../utils";

type UserCardInlineProps = {
  user: any;
  reversed?: boolean;
} & React.HTMLAttributes<HTMLElement>;

export const UserCardInline: React.FC<UserCardInlineProps> = (props) => {
  const { user, reversed, ...rest } = props;

  if (!user) {
    return <></>;
  }

  return (
    <Stack
      maxWidth={"160px"}
      width={"100%"}
      overflow={"hidden"}
      direction={reversed ? "row-reverse" : "row"}
      justifyContent={"flex-start"}
      alignItems={"center"}
      {...rest}
      sx={{
        borderRadius: "1rem",
        padding: "0.2rem",
        cursor: rest.onClick ? "pointer" : "",
        background: "#fafafa",
        backgroundImage:
          "linear-gradient(45deg, rgba(250, 250, 250, 1) 0%, rgba(246, 246, 246, 1) 100%)",
        filter:
          'progid:DXImageTransform.Microsoft.gradient(startColorstr="#fafafa",endColorstr="#f6f6f6",GradientType=1)',
      }}
      onClick={rest.onClick}
    >
      <Box
        sx={{
          width: "2rem",
          height: "2rem",
          cursor: "pointer",
          border: "2px solid #fafafa",
          borderRadius: "100%",
        }}
        component={"img"}
        src={parseIcon(user?.icon)}
        onClick={() => navTo(`/user/profile/${user.username}`, true)}
      />
      <Stack
        alignItems={reversed ? "flex-end" : ""}
        paddingRight={reversed ? 0.5 : 0}
        paddingLeft={reversed ? 0 : 0.5}
        sx={{ width: "calc(100% - 3rem)" }}
      >
        <Box
          sx={{
            width: "100%",
            fontSize: "10pt",
            textAlign: reversed ? "right" : "left",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            cursor: "default",
          }}
        >
          {user?.displayName}
        </Box>
        <Box
          sx={{
            width: "100%",
            fontSize: "8pt",
            textAlign: reversed ? "right" : "left",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            color: "#aaa",
            cursor: "default",
          }}
        >
          @{user?.username}
        </Box>
      </Stack>
    </Stack>
  );
};
