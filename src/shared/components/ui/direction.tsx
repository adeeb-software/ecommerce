import React from "react";
import { useTranslation } from "react-i18next";

type DirectionProviderProps = {
  children: React.ReactNode;
};

export function DirectionProvider({ children }: DirectionProviderProps) {
  const { i18n } = useTranslation();

  React.useEffect(() => {
    const dir = i18n.dir();
    document.documentElement.dir = dir;
    document.documentElement.lang = i18n.resolvedLanguage ?? i18n.language;
  }, [i18n.language, i18n.resolvedLanguage]);

  return <>{children}</>;
}
