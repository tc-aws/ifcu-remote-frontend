import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { postReq2, SYSTEM_MODE, WARNING_CODE } from "../../utils";
import { PageLayout } from "../PageLayout";
import { Realtime, Toggle } from ".";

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
      <div className="flex justify-between">
        <Toggle />
        <Realtime />
      </div>
    </PageLayout>
  );
};
