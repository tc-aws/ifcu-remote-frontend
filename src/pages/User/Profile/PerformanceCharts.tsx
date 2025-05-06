import { Box } from "@mui/material";
import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type PerformanceChartsProps = {
  data: any;
} & React.HTMLAttributes<HTMLElement>;

const generateDateRange = () => {
  const today = new Date();
  const dates = [];
  for (let i = 60; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    dates.push(date.toISOString().split("T")[0]);
  }
  return dates;
};

const aggregateData = (rawData: any) => {
  const aggregated: any = {};

  if (!rawData) {
    return [];
  }
  rawData.forEach((entry: any) => {
    if (entry && entry.time) {
      const normalizedDate = entry.time.split("T")[0]; // Extract YYYY-MM-DD
      if (!aggregated[normalizedDate]) {
        aggregated[normalizedDate] = {
          time: normalizedDate,
          wins: 0,
          losses: 0,
        };
      }
      aggregated[normalizedDate].wins += entry.wins;
      aggregated[normalizedDate].losses += entry.losses;
    }
  });

  return Object.values(aggregated); // Convert back to an array
};

const fillMissingDates = (aggregatedData: any) => {
  const fullDateRange = generateDateRange();
  const dataMap = new Map(
    aggregatedData.map((entry: any) => [entry.time, entry])
  );

  return fullDateRange.map(
    (time) => dataMap.get(time) || { time, wins: 0, losses: 0 }
  );
};

export const PerformanceCharts: React.FC<PerformanceChartsProps> = (props) => {
  const { data } = props;
  const aggregatedData = aggregateData(data);
  const completeData = fillMissingDates(aggregatedData);

  return (
    <Box className="w-full md:w-[calc(60%-0.5rem)]! bg-[#fff] p-4 rounded-2xl">
      <div className="w-full h-96">
        <ResponsiveContainer>
          <BarChart data={completeData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="time"
              interval={7}
              tick={{ fontSize: 12 }}
              tickFormatter={(date) => date.substring(5)}
            />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="losses" stackId="a" fill="#f44336" name="Losses" />
            <Bar dataKey="wins" stackId="a" fill="#4caf50" name="Wins" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Box>
  );
};
