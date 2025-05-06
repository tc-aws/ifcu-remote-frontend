import { Box } from "@mui/material";
import React from "react";

export const Banner: React.FC = () => {
  return (
    <Box className="w-full">
      <Box
        className="w-full h-[150px] md:h-[400px] object-cover object-top rounded-xl"
        component="img"
        src="/images/back-keyforge.jpeg"
      />
    </Box>
  );
};
