import React from "react";
import styled from "styled-components";

const FooterContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 70px;
  width: 100%;
  background: #0e778d;
  color: #fff;
  text-align: center;
`;

export const Footer: React.FC = () => {
  return <FooterContainer>TCG SPHERE © 2025</FooterContainer>;
};
