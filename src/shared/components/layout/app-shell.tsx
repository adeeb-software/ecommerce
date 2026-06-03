import { Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import {
  SidebarInset,
  SidebarProvider,
} from "../../../shared/components/ui/sidebar";
import { AppSidebar } from "./app-sidebar";
import AppNavbar from "./app-navbar";

/**
 * AppShell - Main layout component that provides the shell structure
 * Includes: Navbar, Sidebar, and Outlet for nested routes
 */
export default function AppShell() {
  const { i18n } = useTranslation();
  const dir = i18n.dir();
  const lang = i18n.resolvedLanguage ?? i18n.language;
  const sidebarSide = dir === "rtl" ? "right" : "left";

  useEffect(() => {
    document.documentElement.setAttribute("dir", dir);
    document.documentElement.setAttribute("lang", lang);
  }, [dir, lang]);

  return (
    <SidebarProvider dir={dir}>
      <AppSidebar side={sidebarSide} />
      <SidebarInset className="flex min-h-svh flex-col">
        <AppNavbar />
        <div className="flex-1 p-6">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
