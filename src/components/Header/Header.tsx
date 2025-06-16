import React, { useState } from "react";
import { LANG, LANG_OBJ } from "../../utils";
export const Header: React.FC = () => {
  const [lang, setLang] = useState(LANG(LANG_OBJ.LANG));

  const handleSetLang = (lang: string) => {
    setLang(lang);
  };

  return (
    <div className="flex justify-between items-center py-4 px-4 w-full h-24 bg-(--color-secondary)">
      <img className="h-full object-contain" src="/images/logo.png" />
      <div className="flex gap-2">
        {Object.values(LANG_OBJ.LANG).map((e) => {
          return (
            <div
              key={e}
              onClick={() => {
                handleSetLang(e);
              }}
              className="cursor-pointer"
            >
              {e == lang ? <b className="underline">{e}</b> : <div>{e}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
};
