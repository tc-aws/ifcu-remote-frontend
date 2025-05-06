import { Stack } from "@mui/material";
import { PieChart } from "@mui/x-charts/PieChart";
import React from "react";
import styled from "styled-components";

const Container = styled.div`
  width: 100px;
  height: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #444;
`;

export const WinRatePieChart: React.FC<any> = (props: any) => {
  const { winRate } = props;
  return (
    <Container>
      <PieChart
        height={100}
        width={100}
        margin={{ right: 0, left: 0, top: 0, bottom: 0 }}
        series={[
          {
            data: [
              { id: 0, value: winRate },
              { id: 1, value: 100 - winRate, color: "#fff" },
            ],
            innerRadius: 32,
            outerRadius: 40,
            cornerRadius: 5,
          },
        ]}
      />
      <Stack sx={{ position: "absolute" }} alignItems={"center"}>
        <span style={{ fontSize: "10pt" }}>{winRate}%</span>
        <span style={{ fontSize: "10pt" }}>Win Rate</span>
      </Stack>
    </Container>
  );
};
