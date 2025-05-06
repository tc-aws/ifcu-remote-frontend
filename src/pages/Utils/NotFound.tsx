import React from "react";
import { PageLayout, VFlex } from "../../components";
import { Box } from "@mui/material";

export const NotFound: React.FC = () => {
  return (
    <PageLayout>
      <VFlex>
        <Box>{`404 NOT FOUND`}</Box>
        <Box>
          {`GO BACK TO `}
          <u>
            <a href="/main">MAIN PAGE</a>
          </u>
        </Box>
      </VFlex>
    </PageLayout>
  );
};
