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

const buttonMapping = [
  {
    id: WARNING_CODE.HSWW_AMBER_OUTDOOR,
    text: "發出黃色戶外警報",
    color: "orange",
  },
  {
    id: WARNING_CODE.HSWW_RED_OUTDOOR,
    text: "發出紅色戶外警報",
    color: "red",
  },
  {
    id: WARNING_CODE.HSWW_BLACK_OUTDOOR,
    text: "發出黑色戶外警報",
    color: "black",
  },
  {
    id: WARNING_CODE.HSWW_CANCEL_OUTDOOR,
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
      <FormGroup className="text-(--color-primary)">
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

      {buttonMapping.map(({ id, text, color }) => {
        return (
          <Button
            className="w-[200px] h-[50px]"
            variant={"contained"}
            sx={{ background: color }}
            onClick={() => handleAlarm(id)}
          >
            {text}
          </Button>
        );
      })}
    </Box>
  );
};
