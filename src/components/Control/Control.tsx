import { Box, Button } from "@mui/material";
import { postReq2 } from "../../utils";
import { useDispatch } from "react-redux";
import { WARNING_CODE } from "../../utils";

export const ControlPage: React.FC = () => {
  const dispatch = useDispatch();

  const handleSystemMode = async (warningCode: WARNING_CODE) => {
    await postReq2(
      {
        path: "/warning-system/change-mode",
        data: {
          mode,
        },
      },
      dispatch
    );
  };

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
        className="w-[200px] h-[50px]"
        variant={"contained"}
        onClick={() => handleAlarm(WARNING_CODE.HSWW_AMBER)}
      >
        手動警報（黃色戶外）
      </Button>
      <Button
        sx={{ background: "red" }}
        className="w-[200px] h-[50px]"
        variant={"contained"}
        onClick={() => handleAlarm(WARNING_CODE.HSWW_RED)}
      >
        手動警報（紅色戶外）
      </Button>
      <Button
        sx={{ background: "black" }}
        className="w-[200px] h-[50px]"
        variant={"contained"}
        onClick={() => handleAlarm(WARNING_CODE.HSWW_BLACK)}
      >
        手動警報（黑色戶外）
      </Button>
      <Button
        sx={{ background: "grey" }}
        className="w-[200px] h-[50px]"
        variant={"contained"}
        onClick={() => handleAlarm(WARNING_CODE.HSWW_CANCEL)}
      >
        取消警報
      </Button>
    </Box>
  );
};
