import {
  Circle,
  KeyboardArrowLeft,
  KeyboardArrowRight,
} from "@mui/icons-material";
import { Box, IconButton } from "@mui/material";
import React, { useEffect, useState } from "react";

export type CarouselDataType = {
  imgUrl: string;
  action?: () => void;
};

type CarouselProps = {
  data?: CarouselDataType[];
} & React.HTMLAttributes<HTMLElement>;

export const Carousel: React.FC<CarouselProps> = (props) => {
  const { data } = props;

  const [counter, setCounter] = useState(0);

  const shift = () => {
    if (data) {
      data.forEach((_, index) => {
        const bannerItem = document.getElementById(`banner-item-${index}`);
        if (bannerItem) {
          bannerItem.style.transform = `translateX(${
            -1 * counter * bannerItem.offsetWidth
          }px)`;
        }
      });
    }
  };

  const prev = () => {
    setCounter((p) => p - 1);
  };

  const next = () => {
    setCounter((p) => p + 1);
  };

  useEffect(() => {
    shift();
  }, [counter]);

  return (
    <Box className="relative flex w-full pt-[50%] md:pt-[40%]">
      <Box
        id="banner-ctn"
        className="absolute top-0 w-full flex h-full object-top rounded-xl overflow-hidden"
      >
        {data &&
          data.map((item: CarouselDataType, index: number) => {
            const { imgUrl, action } = item;
            return (
              <Box
                id={`banner-item-${index}`}
                key={index}
                component={"img"}
                className={`w-full flex flex-grow-0 flex-shrink-0 object-cover transition-all duration-300 ease-in-out ${
                  action ? "cursor-pointer" : ""
                }`}
                src={imgUrl}
                onClick={() => {
                  if (action) {
                    action();
                  }
                }}
              />
            );
          })}
      </Box>
      <IconButton
        disabled={counter === 0}
        className="absolute! top-[calc(50%-30px)]! left-0! w-[60px]! h-[60px]!"
        sx={{ color: "#eee" }}
        onClick={prev}
      >
        <KeyboardArrowLeft style={{ fontSize: 50 }} />
      </IconButton>
      <IconButton
        size="large"
        disabled={counter === (data?.length ?? 0) - 1}
        className="absolute! top-[calc(50%-30px)]! right-0! w-[60px]! h-[60px]!"
        sx={{ color: "#eee" }}
        onClick={next}
      >
        <KeyboardArrowRight style={{ fontSize: 50 }} />
      </IconButton>
      <Box
        className="absolute bottom-0 w-full flex justify-center p-4 pt-8"
        color={"#eee"}
      >
        {data &&
          data.map((_, index: number) => {
            return (
              <Box
                key={index}
                className={`${
                  counter === index ? "text-(--color-primary)" : "text-[#eee]"
                }`}
              >
                <Circle
                  className={`mx-1 text-[15px]! cursor-pointer`}
                  onClick={() => setCounter(index)}
                />
              </Box>
            );
          })}
      </Box>
    </Box>
  );
};
