import { t } from "i18next";

export default function SecondPage() {
  return (
    <div className="w-full h-full flex   items-center justify-center">
      <div className="text-3xl font-bold mb-4 ">
        {t("Welcome to Second Page")}
      </div>
      <div className="text-gray-700 dark:text-gray-300">{t("Second page")}</div>
    </div>
  );
}
