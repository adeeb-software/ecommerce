import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { cn } from "@/shared/lib/utils";

type AppLogoProps = {
  className?: string;
};

export function AppLogo({ className }: AppLogoProps) {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language.startsWith("ar");

  return (
    <Link
      to="/"
      className={cn(
        "inline-flex min-w-0 transition-opacity hover:opacity-90",
        className,
      )}
      aria-label={t("app.brand")}
    >
      <span
        className={cn(
          "truncate bg-gradient-to-r from-secondary via-secondary to-primary bg-clip-text text-lg font-bold leading-none text-transparent sm:text-xl",
          "dark:from-secondary dark:via-secondary dark:to-foreground",
          isArabic
            ? "font-sans tracking-normal"
            : "font-serif uppercase tracking-[0.18em]",
        )}
      >
        {t("app.brand")}
      </span>
    </Link>
  );
}
