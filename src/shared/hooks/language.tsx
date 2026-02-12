"use client";

import { Button } from "../components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "../../shared/components/ui/dropdown-menu";
import { t } from "i18next";
import { useTranslation } from "react-i18next";

export function LanguageDropdown() {
  const { i18n } = useTranslation();

  const changeLanguage = (lang: "en" | "ar") => {
    if (i18n.language === lang) return;
    // useEffect(() => {
    i18n.changeLanguage(lang);
    // }, []);

    alert(`Language changed to ${lang}`);
    localStorage.setItem("lang", lang);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">🌐 {t("Language")}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-32">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{t("Select language")}</DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={i18n.language}
            onValueChange={(value) => changeLanguage(value as "en" | "ar")}
          >
            <DropdownMenuRadioItem value="en">
              {t("English")}
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="ar">
              {t("Arabic")}
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
