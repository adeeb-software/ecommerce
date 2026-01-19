import { Outlet } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "./app-sidebar";
import AppNavbar from "./app-navbar";

/**
 * AppShell - Main layout component that provides the shell structure
 * Includes: Navbar, Sidebar, and Outlet for nested routes
 */
export default function AppShell() {
    return (
        <SidebarProvider>
            <div className="flex min-h-screen flex-row">
                <AppSidebar />
                <div className="flex flex-1">
                    <AppNavbar />
                    <main className="flex-1 p-6">
                        <Outlet />
                    </main>
                </div>
            </div>
        </SidebarProvider>
    );
}
