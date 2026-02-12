// import * as React from "react";
import {
  Calendar,
  Home,
  Inbox,
  Search,
  Settings,
  Bitcoin,
  List,
  ShoppingCart as Cart,
  Navigation,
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
import { Button } from "../../../shared/components/ui/button";

// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuGroup,
//   DropdownMenuLabel,
//   DropdownMenuRadioGroup,
//   DropdownMenuRadioItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
import { LanguageDropdown } from "@/shared/hooks/language";
import { t } from "i18next";
// Menu items
const items = [
  {
    title: "Home",
    url: "/",
    icon: Home,
  },
  {
    title: "Second page",
    url: "/second",
    icon: Bitcoin,
  },
  {
    title: "Products",
    url: "/products",
    icon: List,
  },
  {
    title: "Cart",
    url: "/Cart",
    icon: Cart,
  },

  {
    title: "Inbox",
    url: "/inbox",
    icon: Inbox,
  },

  {
    title: "Calendar",
    url: "/calendar",
    icon: Calendar,
  },
  {
    title: "Search",
    url: "/search",
    icon: Search,
  },
  {
    title: "Settings",
    url: "/settings",
    icon: Settings,
  },
];
export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{t("Navigation")}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <Link to={item.url}>
                      <item.icon />
                      <span>{t(item.title)}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        {/* 🔽 Language switcher */}
        <div className="px-2 mt-4">
          <LanguageDropdown />
        </div>

        {/* Logout button at the bottom */}
        <div className="mt-auto">
          <LogoutButton />
        </div>
      </SidebarContent>
    </Sidebar>
  );
}
