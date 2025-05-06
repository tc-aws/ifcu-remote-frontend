import { Box } from "@mui/material";
import React from "react";
import { MatchesRecords } from "../../../components";
import { SimpleUserType } from "../../../config";

type MatchResultsProps = {
  records: any;
  usersInfo: SimpleUserType[];
} & React.HTMLAttributes<HTMLElement>;

export const MatchResults: React.FC<MatchResultsProps> = (props) => {
  const { records, usersInfo } = props;

  return (
    <>
      {records && records.length > 0 && (
        <Box className="w-full md:w-[calc(40%-0.5rem)]! bg-[#fff] p-4 rounded-2xl">
          <Box className="pb-4 font-bold">MATCH RECORD</Box>
          <MatchesRecords records={records} usersInfo={usersInfo} />
        </Box>
      )}
    </>
  );
};
