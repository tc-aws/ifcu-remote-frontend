import { Box, IconButton, Stack } from "@mui/material";
import React from "react";
import { navTo, parseIcon } from "../../utils";
import { EmojiEvents } from "@mui/icons-material";

type PlayerCardLiteProps = {
  player: any;
  handleClick?: () => void;
  selected?: boolean;
  disabled?: boolean;
  reversed?: boolean;
  winner?: boolean;
} & React.HTMLAttributes<HTMLElement>;

export const PlayerCardLite: React.FC<PlayerCardLiteProps> = (props) => {
  const { player, handleClick, reversed, selected, disabled, winner, ...rest } =
    props;
  return (
    <Stack
      direction={reversed ? "row-reverse" : "row"}
      className={`
        relative
        ${
          selected
            ? disabled
              ? "shadow-(--shadow-disabled)"
              : "shadow-(--shadow-selected)"
            : ""
        } w-[calc(50%-0.5rem)] bg-gradient-to-r from-[#fafafa] to-[#f6f6f6] justify-start items-center p-1 rounded-2xl`}
      {...rest}
    >
      <Box
        className="w-[30px] h-[30px] rounded-full cursor-pointer"
        component={"img"}
        src={parseIcon(player?.icon)}
        onClick={() => navTo(`/user/profile/${player?.username}`, true)}
      />
      <Stack
        className={`
          ${
            handleClick
              ? disabled
                ? "cursor-default"
                : "cursor-pointer"
              : "cursor-default"
          }
          ${reversed ? "items-end" : ""}
          w-[calc(100%-30px)] px-2
         `}
        onClick={() => {
          disabled ? null : handleClick && handleClick();
        }}
      >
        <Box
          className={`
            ${reversed ? "text-right" : ""}
            w-full truncate text-[10pt]`}
        >
          {player?.displayName}
        </Box>
        <Box
          className={`
            text-[#aaa]
            text-[8pt]
            ${reversed ? "text-right" : ""}
             w-full truncate`}
        >
          @{player?.username}
        </Box>
      </Stack>

      {winner && (
        <Box
          className={` 
          ${reversed ? "left-0" : ""}
          absolute top-[-5px] right-0 
          mx-[-5px]
          rounded-full
          w-[20.2px]
          h-[20.2px]
          ${
            disabled
              ? "shadow-(--shadow-disabled)"
              : "shadow-(--shadow-selected)"
          }
          border-[#eee]
          bg-[#fff]`}
        >
          <IconButton
            disabled
            className={`
              p-0! 
              top-[-3px]! 
              ${
                disabled
                  ? "text-(--color-secondary)!"
                  : "text-(--color-primary)!"
              }`}
          >
            <EmojiEvents fontSize={"small"} />
          </IconButton>
        </Box>
      )}
    </Stack>
  );
};
