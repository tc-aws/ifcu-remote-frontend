export enum LANG_ENUM {
  EN = "EN",
  ZH_S = "ZH_S",
  ZH_T = "ZH_T",
}

export const LANG_OBJ = {
  LANG: {
    EN: "EN",
    ZH_S: "簡",
    ZH_T: "繁",
  },
  SYSTEM_TITLE: {
    EN: "",
    ZH_S: "",
    ZH_T: "暑熱天氣警報系統",
  },
  HSWW_AMBER_OUTDOOR: {
    EN: "",
    ZH_S: "",
    ZH_T: "發出黃色警報 (戶外)",
  },
  HSWW_RED_OUTDOOR: {
    EN: "",
    ZH_S: "",
    ZH_T: "發出紅色警報 (戶外)",
  },
  HSWW_BLACK_OUTDOOR: {
    EN: "",
    ZH_S: "",
    ZH_T: "發出黑色警報 (戶外)",
  },
  HSWW_CANCEL_OUTDOOR: {
    EN: "",
    ZH_S: "",
    ZH_T: "取消警報",
  },
  HSWW_AMBER_INDOOR: {
    EN: "",
    ZH_S: "",
    ZH_T: "發出黃色警報 (室内)",
  },
  HSWW_RED_INDOOR: {
    EN: "",
    ZH_S: "",
    ZH_T: "發出紅色警報 (室内)",
  },
  HSWW_BLACK_INDOOR: {
    EN: "",
    ZH_S: "",
    ZH_T: "發出黑色警報 (室内)",
  },
  HSWW_CANCEL_INDOOR: {
    EN: "",
    ZH_S: "",
    ZH_T: "取消警報",
  },
  SYSTEM_MODE: {
    AUTO: {
      EN: "",
      ZH_S: "",
      ZH_T: "自動模式",
    },
    MANUAL: {
      EN: "",
      ZH_S: "",
      ZH_T: "手動模式",
    },
  },
  CURRENT_SITUATION_TEXT: { EN: "", ZH_S: "", ZH_T: "目前暑熱天氣警報" },
  WARNING_COLOR: {
    AMBER: { EN: "", ZH_S: "", ZH_T: "黃" },
    RED: { EN: "", ZH_S: "", ZH_T: "紅" },
    BLACK: { EN: "", ZH_S: "", ZH_T: "黑" },
    CANCEL: { EN: "", ZH_S: "", ZH_T: "取消" },
  },
};

let CURRENT_LANG = LANG_ENUM.ZH_T;

const initLanguage = () => {
  const lang = sessionStorage.getItem("LANGUAGE") as LANG_ENUM;
  if (!Object.values(LANG_ENUM).includes(lang)) {
    sessionStorage.setItem("LANGUAGE", LANG_ENUM.ZH_T);
    CURRENT_LANG = LANG_ENUM.ZH_T;
  }
  CURRENT_LANG = lang;
};

initLanguage();

export const LANG = (langObj: object) => {
  return (langObj as any)[CURRENT_LANG];
};
