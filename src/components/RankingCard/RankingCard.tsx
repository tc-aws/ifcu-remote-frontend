import { Box } from "@mui/material";
import { HFlex } from "../Flex";
import { UserCardInline } from "../Player";

type RankingCardType = { user: any; eloRanking: number; eloRating: number };

export const RankingCard: React.FC<RankingCardType> = (props) => {
  const { user, eloRanking, eloRating } = props;
  return (
    <HFlex justifyContent={"space-between"}>
      <Box>{eloRanking}</Box>
      <UserCardInline user={user} />
      <Box>{eloRating.toFixed(2)}</Box>
    </HFlex>
  );
};
