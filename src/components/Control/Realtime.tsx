import { useState } from "react";
import { CURRENT_LANG, HSWW_ICON, LANG, WARNING_CODE } from "../../utils";

export const Realtime: React.FC = () => {
  const [realtimeWarning, setRealtimeWarning] = useState(
    WARNING_CODE.HSWW_AMBER_INDOOR
  );

  return (
    <div className="w-[400px] flex flex-col justify-start items-center gap-4 bg-(--color-secondary) pt-24">
      <div className="text-2xl">
        {LANG.CURRENT_SITUATION_TEXT[CURRENT_LANG]}
      </div>
      <img className="w-[100px] h-[100px]" src={HSWW_ICON[realtimeWarning]} />
    </div>
  );
};
