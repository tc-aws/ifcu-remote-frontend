import styled from "@emotion/styled";
import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";

type StyledHeaderProps = {
  justifyContent: string;
};

const StyledHeader = styled.div<StyledHeaderProps>`
  display: flex;
  flex-direction: row;
  justify-content: ${(props) => props.justifyContent};
  width: 100%;
  height: calc(120px + 2rem);
  padding: 2rem 3rem;
  margin-bottom: 2rem;
`;

export const HeaderWelcome: React.FC = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  const handleResize = () => {
    setWindowWidth(window.innerWidth);
  };

  useEffect(() => {
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <StyledHeader
      justifyContent={windowWidth < 700 ? "center" : "space-between"}
    >
      <Box
        component="img"
        sx={{
          height: "100%",
        }}
        src="/images/logo.png"
      />
    </StyledHeader>
  );
};
