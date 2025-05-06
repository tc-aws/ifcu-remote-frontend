import { Box } from "@mui/material";
import React from "react";

type InlineNameProps = {
  name: string;
} & React.HTMLAttributes<HTMLElement>;

export const InlineName: React.FC<InlineNameProps> = (prop) => {
  const { name, ...rest } = prop;
  return (
    <Box
      className={
        "text-[12pt] w-full whitespace-nowrap overflow-hidden overflow-ellipsis"
      }
      {...rest}
    >
      {name}
    </Box>
  );
};
