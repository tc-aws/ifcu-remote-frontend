import { Box } from "@mui/material";
import React from "react";
import { PageLayout, RichEditor, VFlex } from "../../components";
import { getSelectedGame } from "../../utils";

export const News: React.FC = () => {
  const gameName = getSelectedGame();

  return (
    <PageLayout>
      <VFlex>
        <RichEditor />
        <Box>{gameName} - NEWS, COMMING SOON</Box>
      </VFlex>
    </PageLayout>
  );
};
