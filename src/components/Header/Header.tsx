import React from "react";
export const Header: React.FC = () => {
  return (
    <div className="flex items-center py-4 px-4 w-full h-24 bg-(--color-secondary)">
      <img className="h-full object-contain" src="/images/logo.png" />
    </div>
  );
};
