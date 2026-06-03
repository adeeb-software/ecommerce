// src/components/auth/LogoutButton.tsx
import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../../features/auth/context/AuthContext";
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "../../../shared/components/ui/sidebar";
import { LogOut } from "lucide-react";
import { Button } from "../ui/button";
import { useTranslation } from "react-i18next";

export default function LogoutButton() {
  const { t } = useTranslation();
  const auth = useContext(AuthContext);
  const navigate = useNavigate();

  if (!auth) throw new Error("LogoutButton must be used inside AuthProvider");

  const handleLogout = () => {
    auth.logout(); // أي كود لوج آوت تبعك
    navigate("/login");
  };

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton onClick={handleLogout}>
          <Button>
            <LogOut className="mr-2 h-4 w-4" />
            {t("navigation.logout")}
          </Button>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
