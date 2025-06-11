import {
  Box,
  Button,
  FormControlLabel,
  FormGroup,
  Switch,
} from "@mui/material";
import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  postReq2,
  SYSTEM_MODE,
  SYSTEM_MODE_NAME,
  WARNING_CODE,
} from "../../utils";

export const ControlPage: React.FC = () => {
  const dispatch = useDispatch();

  const [systemMode, setSystemMode] = useState(SYSTEM_MODE.AUTO);

  const handleChangeSystemMode = async (mode: SYSTEM_MODE) => {
    await postReq2(
      {
        path: "/warning-system/change-mode",
        data: { mode },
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
    <Box className="flex flex-col gap-4 justify-center items-center w-screen h-screen bg-(--color-secondary)">
      <FormGroup>
        <FormControlLabel
          control={
            <Switch
              onChange={(e) => {
                setSystemMode(() => {
                  const targetMode = e.target.checked
                    ? SYSTEM_MODE.MANUAL
                    : SYSTEM_MODE.AUTO;
                  handleChangeSystemMode(targetMode);
                  return targetMode;
                });
              }}
            />
          }
          label={SYSTEM_MODE_NAME[systemMode]}
        />
      </FormGroup>

      <Button
        sx={{ background: "orange" }}
        className="w-[200px] h-[50px]"
        variant={"contained"}
        onClick={() => handleAlarm(WARNING_CODE.HSWW_AMBER_OUTDOOR)}
      >
        手動警報（黃色戶外）
      </Button>
      <Button
        sx={{ background: "red" }}
        className="w-[200px] h-[50px]"
        variant={"contained"}
        onClick={() => handleAlarm(WARNING_CODE.HSWW_RED_OUTDOOR)}
      >
        手動警報（紅色戶外）
      </Button>
      <Button
        sx={{ background: "black" }}
        className="w-[200px] h-[50px]"
        variant={"contained"}
        onClick={() => handleAlarm(WARNING_CODE.HSWW_BLACK_OUTDOOR)}
      >
        手動警報（黑色戶外）
      </Button>
      <Button
        sx={{ background: "grey" }}
        className="w-[200px] h-[50px]"
        variant={"contained"}
        onClick={() => handleAlarm(WARNING_CODE.HSWW_CANCEL_OUTDOOR)}
      >
        取消警報
      </Button>
    </Box>
  );
};
