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
import { useTranslation } from "react-i18next";

export function LanguageDropdown() {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.resolvedLanguage ?? i18n.language;

  const changeLanguage = (lang: "en" | "ar") => {
    if (currentLang.startsWith(lang)) return;
    void i18n.changeLanguage(lang);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">🌐 {t("language.label")}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-32">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{t("language.select")}</DropdownMenuLabel>
          <DropdownMenuRadioGroup
            value={currentLang.startsWith("ar") ? "ar" : "en"}
            onValueChange={(value) => changeLanguage(value as "en" | "ar")}
          >
            <DropdownMenuRadioItem value="en">
              {t("language.english")}
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem value="ar">
              {t("language.arabic")}
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
