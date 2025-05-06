import styled from "@emotion/styled";
import { ArrowForward } from "@mui/icons-material";
import { Box, Button, Card, CardActions, CardContent } from "@mui/material";
import React from "react";
const StyledMerchantCard = styled.div`
  .styled-content {
    cursor: pointer;
    width: 350px;
    height: 350px;

    img {
      width: 100%;
      height: 100%;
    }
  }
`;

type MerchantCard = {
  src: string;
  text: string;
};
export const MerchantCard: React.FC<MerchantCard> = (props: MerchantCard) => {
  const { src, text } = props;

  return (
    <StyledMerchantCard onClick={() => {}}>
      <Card variant="outlined">
        <CardContent className="styled-content">
          {/* <Box component="img" src="" /> */}
          <Box component="img" src={src} />
        </CardContent>
        <CardActions>
          <Button endIcon={<ArrowForward />}>{text}</Button>
        </CardActions>
      </Card>
    </StyledMerchantCard>
  );
};
