import { Box } from "@mui/material";
import React from "react";
import { Footer, Header } from "../Header";

type PageLayoutProps = {
  children: React.ReactNode;
};

export const PageLayout: React.FC<PageLayoutProps> = (props) => {
  const { children } = props;
  return (
    <>
      <Header />
      <Box className="flex justify-center w-full bg-gradient-to-r from-[#f3f3f3] to-[#eee]">
        <Box className="flex justify-center p-4 mb-12 w-full max-w-[1090px] min-h-[100vh]">
          {children}
        </Box>
      </Box>
      <Footer />
    </>
  );
};
