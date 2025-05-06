import React from "react";

type SimpleLinkProps = {
  href: string;
  target?: string;
  children: any;
} & React.HTMLAttributes<HTMLElement>;

export const SimpleLink: React.FC<SimpleLinkProps> = (prop) => {
  const { href, target, children, ...rest } = prop;
  return (
    <a href={href} target={target} {...rest}>
      {children}
    </a>
  );
};
