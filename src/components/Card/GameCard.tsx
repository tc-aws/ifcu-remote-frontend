import styled from "@emotion/styled";
import { Box } from "@mui/material";
import React from "react";

type GameCard = {
  src: string;
};

const StyledGameCard = styled.div`
  .img {
    width: 250px;
  }
`;

export const GameCard: React.FC<GameCard> = (props: GameCard) => {
  const { src } = props;

  return (
    <StyledGameCard>
      <Box component={"img"} className="img" src={src} />
    </StyledGameCard>
  );
};
