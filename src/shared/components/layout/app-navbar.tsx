import { useState, useEffect } from "react";
import { Button } from "../../../shared/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../../../shared/components/ui/navigation-menu";
import { Link } from "react-router-dom";
import { SidebarTrigger } from "../ui/sidebar";
import { ModeToggle } from "../toggle/mode-toggle";
import { useTranslation } from "react-i18next";
import { cn } from "@/shared/lib/utils";
import { AppLogo } from "./app-logo";

export default function AppNavbar() {
  const { t, i18n } = useTranslation();
  const isRtl = i18n.dir() === "rtl";
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b text-primary transition-all duration-300 dark:text-foreground",
        isScrolled
          ? "border-border/50 bg-background/80 shadow-sm backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="container mx-auto flex h-14 items-center justify-between gap-3 px-4">
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
          <SidebarTrigger
            className={cn(
              "shrink-0 text-primary dark:text-foreground",
              isRtl && "scale-x-[-1]",
            )}
          />
          <AppLogo className="min-w-0" />
        </div>
        <NavigationMenu className="hidden md:flex [&_[data-slot=navigation-menu-trigger]]:text-primary dark:[&_[data-slot=navigation-menu-trigger]]:text-foreground">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>{t("navigation.menu")}</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid gap-2 p-4 w-50">
                  <li>
                    <NavigationMenuLink asChild>
                      <Link to="/">{t("navigation.main")}</Link>
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink asChild>
                      <Link to="/products">{t("navigation.products")}</Link>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        <Link
          to="/cart"
          className="shrink-0 font-medium transition-colors hover:text-secondary dark:hover:text-secondary"
        >
          {t("navigation.cart")}
        </Link>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            asChild
            className="border-primary/30 text-primary hover:bg-primary/10 dark:border-foreground/30 dark:text-foreground dark:hover:bg-foreground/10"
          >
            <Link to="/login">{t("auth.login")}</Link>
          </Button>
        </div>
        <ModeToggle />
      </div>
    </header>
  );
}
