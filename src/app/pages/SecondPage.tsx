import { useTranslation } from "react-i18next";

export default function SecondPage() {
  const { t } = useTranslation();

  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="text-3xl font-bold mb-4">
        {t("pages.second.welcome")}
      </div>
      <div className="text-primary dark:text-primary-foreground">
        {t("pages.second.title")}
      </div>
    </div>
  );
}
