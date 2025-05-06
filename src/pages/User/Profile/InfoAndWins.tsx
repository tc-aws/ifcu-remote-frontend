import React from "react";
import { RatingAndWins, UserProfile, VFlex } from "../../../components";
import { GAME_NAMES } from "../../../config";

type InfoAndWinsProps = {
  user: any;
  winLossRecord: any;
  elo: any;
  gameName: GAME_NAMES;
} & React.HTMLAttributes<HTMLElement>;

export const InfoAndWins: React.FC<InfoAndWinsProps> = (props) => {
  const { user, winLossRecord, elo, gameName } = props;

  return (
    <VFlex className="w-full! md:w-[calc(60%-0.5rem)]!" spacing={2}>
      <UserProfile user={user} gameName={gameName} elo={elo} />
      <RatingAndWins
        winLossRecord={winLossRecord}
        elo={elo}
        gameName={gameName}
      />
    </VFlex>
  );
};
