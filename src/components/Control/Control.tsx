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
import { PageLayout } from "../PageLayout";

const buttonMappingOutdoor = [
  {
    id: WARNING_CODE.HSWW_AMBER_OUTDOOR,
    text: "發出黃色警報 (戶外)",
    color: "orange",
  },
  {
    id: WARNING_CODE.HSWW_RED_OUTDOOR,
    text: "發出紅色警報 (戶外)",
    color: "red",
  },
  {
    id: WARNING_CODE.HSWW_BLACK_OUTDOOR,
    text: "發出黑色警報 (戶外)",
    color: "black",
  },
  {
    id: WARNING_CODE.HSWW_CANCEL_OUTDOOR,
    text: "取消警報",
    color: "grey",
  },
];

const buttonMappingIndoor = [
  {
    id: WARNING_CODE.HSWW_AMBER_INDOOR,
    text: "發出黃色警報 (室内)",
    color: "orange",
  },
  {
    id: WARNING_CODE.HSWW_RED_INDOOR,
    text: "發出紅色警報 (室内)",
    color: "red",
  },
  {
    id: WARNING_CODE.HSWW_BLACK_INDOOR,
    text: "發出黑色警報 (室内)",
    color: "black",
  },
  {
    id: WARNING_CODE.HSWW_CANCEL_INDOOR,
    text: "取消警報",
    color: "grey",
  },
];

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
    ).then((res) => {
      if (res.data.mode) {
        setSystemMode(res.data.mode);
      }
    });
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
    <PageLayout>
      <Box className="flex flex-col gap-4 justify-center items-center w-full h-[calc(100vh-6rem)] bg-(--color-secondary)">
        <Box className="text-2xl">暑熱天氣警報系統</Box>

        <FormGroup className="text-(--color-primary)">
          <FormControlLabel
            control={
              <Switch
                onChange={(e) => {
                  const targetMode = e.target.checked
                    ? SYSTEM_MODE.MANUAL
                    : SYSTEM_MODE.AUTO;
                  handleChangeSystemMode(targetMode);
                  return targetMode;
                }}
              />
            }
            label={SYSTEM_MODE_NAME[systemMode]}
          />
        </FormGroup>

        <Box className="flex gap-4">
          <Box className="flex flex-col gap-4">
            {buttonMappingOutdoor.map(({ id, text, color }) => {
              const disabled = systemMode === SYSTEM_MODE.AUTO;
              return (
                <Button
                  key={id}
                  className="w-[200px] h-[50px]"
                  variant={"contained"}
                  sx={{ background: color }}
                  onClick={() => handleAlarm(id)}
                  disabled={disabled}
                >
                  {text}
                </Button>
              );
            })}
          </Box>

          <Box className="flex flex-col gap-4">
            {buttonMappingIndoor.map(({ id, text, color }) => {
              const disabled = systemMode === SYSTEM_MODE.AUTO;
              return (
                <Button
                  key={id}
                  className="w-[200px] h-[50px]"
                  variant={"contained"}
                  sx={{ background: color }}
                  onClick={() => handleAlarm(id)}
                  disabled={disabled}
                >
                  {text}
                </Button>
              );
            })}
          </Box>
        </Box>
      </Box>
    </PageLayout>
  );
};
