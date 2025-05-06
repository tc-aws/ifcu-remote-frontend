import styled from "@emotion/styled";
import { Box } from "@mui/material";
import React from "react";

type ServiceCard = {
  title: string;
  text: string;
  windowWidth?: number;
};

const StyledServiceCard = styled.div<any>`
  width: ${(props) => (props.windowWidth < 700 ? "100%" : "25%")};
  border-radius: 2rem;
  padding: 2rem;
  background-color: #fff;

  .title {
    font-size: 16pt;
    margin-bottom: 1rem;
  }
`;

export const ServiceCard: React.FC<ServiceCard> = (props: ServiceCard) => {
  const { title, text, windowWidth } = props;

  return (
    <StyledServiceCard windowWidth={windowWidth}>
      <Box className="title">{title}</Box>
      <Box className="text">{text}</Box>
    </StyledServiceCard>
  );
};
