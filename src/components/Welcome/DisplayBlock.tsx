import styled from "@emotion/styled";
import React from "react";

type DisplayBlockProps = {
  titleEng?: string;
  titleChi?: string;
  backgroundColor?: string;
  height?: string;
  windowWidth?: number;
} & React.HTMLAttributes<HTMLElement>;

type StyledBlockProps = {
  backgroundColor?: string;
  height?: string;
  windowWidth?: number;
};

const StyledBlock = styled.div<StyledBlockProps>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  background-color: ${(prop) => prop.backgroundColor ?? " #d7f2f4"};
  padding: 3rem;
`;

const StyledTitle = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-bottom: 3rem;
`;

const StyledTitleEng = styled.div`
  color: #2b778d;
`;

const StyledTitleChi = styled.div`
  color: #353738;
  font-size: 21pt;
  line-height: 30px;
`;

export const DisplayBlock: React.FC<DisplayBlockProps> = (
  props: DisplayBlockProps
) => {
  const { titleEng, titleChi, backgroundColor, windowWidth, height, children } =
    props;
  return (
    <StyledBlock
      windowWidth={windowWidth}
      backgroundColor={backgroundColor}
      height={height}
    >
      <StyledTitle>
        <StyledTitleEng>{titleEng}</StyledTitleEng>
        <StyledTitleChi>{titleChi}</StyledTitleChi>
      </StyledTitle>
      {children}
    </StyledBlock>
  );
};
