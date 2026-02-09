import React from "react";
import { useTranslation } from "react-i18next";

type DirectionProviderProps = {
  children: React.ReactNode;
  direction?: "rtl" | "ltr";
};

export function DirectionProvider({
  children,
  direction,
}: DirectionProviderProps) {
  const { i18n } = useTranslation();

  React.useEffect(() => {
    const dir = i18n.dir();
    document.documentElement.dir = dir;
    document.documentElement.lang = i18n.language;
  }, [direction, i18n.language]);

  return <>{children}</>;
}
