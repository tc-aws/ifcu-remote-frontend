import { Box, Stack } from "@mui/material";
import React from "react";

type HeadCountProps = {
  num: any;
} & React.HTMLAttributes<HTMLElement>;

export const HeadCount: React.FC<HeadCountProps> = (props) => {
  const { num, ...rest } = props;
  return (
    <Stack
      direction={"row"}
      justifyContent={"flex-start"}
      alignItems={"center"}
      {...rest}
      sx={{
        background: "#fafafa",
        borderRadius: "100%",
      }}
    >
      <Box
        sx={{
          width: "2rem",
          height: "2rem",
          border: "2px solid #fafafa",
          borderRadius: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: "9pt",
        }}
      >
        {num}
      </Box>
    </Stack>
  );
};
