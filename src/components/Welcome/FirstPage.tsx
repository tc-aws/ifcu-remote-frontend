import { Box, Button, Stack } from "@mui/material";
import React from "react";
import { navTo } from "../../utils";

type FirstPageProps = { windowWidth: number };

export const FirstPage: React.FC<FirstPageProps> = (props) => {
  const { windowWidth } = props;

  const scrollTo = (): void => {
    document
      .getElementById("contact-us")
      ?.scrollIntoView({ behavior: "smooth", block: "end", inline: "nearest" });
  };

  return (
    <Stack
      direction={windowWidth < 700 ? "column" : "row"}
      justifyContent={"space-between"}
      alignItems={windowWidth < 700 ? "center" : "flex-start"}
      padding={windowWidth < 700 ? "1rem" : "3rem"}
      minHeight={windowWidth < 700 ? "none" : "450px"}
      spacing={8}
    >
      <Stack
        width={windowWidth < 700 ? "100%" : "40%"}
        maxWidth={"450px"}
        alignItems={windowWidth < 700 ? "center" : "flex-start"}
      >
        <Box fontSize={"30pt"}>TCG Sphere</Box>
        <Box fontSize={"30pt"}>為你搜羅全球佳作</Box>

        <Box margin={"3rem 0"}>
          我們是一家專注於 TCG (Trading Card Games) 的代理與批發公司，
          致力於將全球最優質的卡牌遊戲帶到玩家與店家的手中。我們提供
          可靠的產品供應、數據支持及市場推廣，為您打造無憂的合作體驗。
        </Box>
        <Stack direction={"row"} spacing={2}>
          <Button variant="contained" onClick={scrollTo}>
            聯繫我們
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              navTo("/main");
            }}
          >
            查看更多
          </Button>
        </Stack>
      </Stack>

      <Box width={windowWidth < 700 ? "100%" : "60%"} position={"relative"}>
        <Box
          position={windowWidth < 700 ? "relative" : "absolute"}
          top={windowWidth < 700 ? "0" : "-140px"}
          display={"flex"}
          justifyContent={"center"}
          width={"100%"}
        >
          <img
            src="/images/bundle.png"
            style={{ width: "100%", maxWidth: "450px" }}
          />
        </Box>
      </Box>
    </Stack>
  );
};
