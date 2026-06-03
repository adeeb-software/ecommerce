import {
  Calendar,
  Home,
  Inbox,
  Search,
  Settings,
  Bitcoin,
  List,
  ShoppingCart as Cart,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../../../shared/components/ui/sidebar";
import { Link } from "react-router-dom";
import LogoutButton from "../toggle/LogoutButton";
import { LanguageDropdown } from "@/shared/hooks/language";
import { useTranslation } from "react-i18next";

const items = [
  { titleKey: "navigation.home", url: "/", icon: Home },
  { titleKey: "navigation.secondPage", url: "/second", icon: Bitcoin },
  { titleKey: "navigation.products", url: "/products", icon: List },
  { titleKey: "navigation.cart", url: "/cart", icon: Cart },
  { titleKey: "navigation.inbox", url: "/inbox", icon: Inbox },
  { titleKey: "navigation.calendar", url: "/calendar", icon: Calendar },
  { titleKey: "navigation.search", url: "/search", icon: Search },
  { titleKey: "navigation.settings", url: "/settings", icon: Settings },
] as const;

type AppSidebarProps = {
  side?: "left" | "right";
};

export function AppSidebar({ side = "left" }: AppSidebarProps) {
  const { t } = useTranslation();

  return (
    <Sidebar side={side} collapsible="offcanvas">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{t("navigation.label")}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.titleKey}>
                  <SidebarMenuButton asChild>
                    <Link to={item.url}>
                      <item.icon />
                      <span>{t(item.titleKey)}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <div className="px-2 mt-4">
          <LanguageDropdown />
        </div>
        <div className="mt-auto">
          <LogoutButton />
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
