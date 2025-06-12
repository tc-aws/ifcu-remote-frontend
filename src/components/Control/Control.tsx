import {
  Box,
  Button,
  FormControlLabel,
  FormGroup,
  Switch,
} from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
  postReq2,
  SYSTEM_MODE,
  SYSTEM_MODE_NAME,
  WARNING_CODE,
} from "../../utils";
import { PageLayout } from "../PageLayout";

const buttonMapping = [
  [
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
  ],
  [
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
  ],
];

export const ControlPage: React.FC = () => {
  const dispatch = useDispatch();

  const [systemMode, setSystemMode] = useState(null);

  const getSystemMode = async () => {
    await postReq2(
      {
        path: "/warning-system/get-mode",
      },
      dispatch
    ).then((res) => {
      if (res.data.mode) {
        setSystemMode(res.data.mode);
      }
    });
  };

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

  const handleCrawler = async () => {
    await axios({
      method: "GET",
      url: "https://data.weather.gov.hk/weatherAPI/opendata/hsww.php?lang=en",
    }).then((res) => {
      if (!res || !res.data) {
      } else {
        // re-render
        console.log(res.data);
        // const data = await response.json();
      }
    });
  };

  useEffect(() => {
    getSystemMode();
    handleCrawler();

    const interval = setInterval(() => {
      handleCrawler();
    }, 10 * 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <PageLayout>
      <Box className="flex flex-col gap-4 justify-center items-center w-full h-[calc(100vh-6rem)] bg-(--color-secondary)">
        {systemMode && (
          <>
            <Box className="text-2xl">暑熱天氣警報系統</Box>
            <FormGroup className="text-(--color-primary)">
              <FormControlLabel
                control={
                  <Switch
                    checked={systemMode === SYSTEM_MODE.MANUAL}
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
              {buttonMapping.map((list, key) => {
                return (
                  <Box key={key} className="flex flex-col gap-4">
                    {list.map(({ id, text, color }) => {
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
                );
              })}
            </Box>
          </>
        )}
      </Box>
    </PageLayout>
  );
};
