import { Button } from "../../shared/components/ui/button";
import { t } from "i18next";
export default function Home() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-4">
        {t("Welcome to E-Commerce App")}
      </h1>

      <Button>{t("Get Started")}</Button>
    </div>
  );
}
