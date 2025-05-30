import { Box, Button } from "@mui/material";
import { postReq2 } from "../../utils";
import { useDispatch } from "react-redux";

export enum WARNING_CODE {
  HSWW_YELLOW = "HSWW_YELLOW",
  HSWW_RED = "HSWW_RED",
  HSWW_BLACK = "HSWW_BLACK",
  HSWW_CANCEL = "HSWW_CANCEL",
}

export const ControlPage: React.FC = () => {
  const dispatch = useDispatch();

  const handleAlarm = async (warningCode: WARNING_CODE) => {
    await postReq2(
      {
        path: "/warning-system/manual-publish",
        data: {
          warningCode,
        },
      },
      dispatch
    );
  };

  return (
    <Box className="flex flex-col gap-4 justify-center items-center w-screen h-screen">
      <Button
        sx={{ background: "orange" }}
        className="w-[200px] h-[50px] "
        variant={"contained"}
        onClick={() => handleAlarm(WARNING_CODE.HSWW_YELLOW)}
      >
        手動警告（黃色戶外）
      </Button>
      <Button
        sx={{ background: "red" }}
        className="w-[200px] h-[50px]"
        variant={"contained"}
        onClick={() => handleAlarm(WARNING_CODE.HSWW_RED)}
      >
        手動警告（紅色戶外）
      </Button>
      <Button
        sx={{ background: "black" }}
        className="w-[200px] h-[50px]"
        variant={"contained"}
        onClick={() => handleAlarm(WARNING_CODE.HSWW_BLACK)}
      >
        手動警告（黑色戶外）
      </Button>
      <Button
        sx={{ background: "grey" }}
        className="w-[200px] h-[50px]"
        variant={"contained"}
        onClick={() => handleAlarm(WARNING_CODE.HSWW_CANCEL)}
      >
        取消警告
      </Button>
    </Box>
  );
};
