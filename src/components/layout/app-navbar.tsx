import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Link } from "react-router-dom";
import { SidebarTrigger } from "../ui/sidebar";
import { ModeToggle } from "../toggle/mode-toggle";

export default function AppNavbar() {
  return (
    <header className="w-full border-b bg-background">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <SidebarTrigger />
        <div className="text-lg font-bold">E-Commerce</div>
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Menu</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid gap-2 p-4 w-50">
                  <li>
                    <NavigationMenuLink asChild>
                      <Link to="/">Main</Link>
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink asChild>
                      <Link to="/products">Products</Link>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2">
          <Button variant="outline">Login</Button>
        </div>
        <ModeToggle />
      </div>
    </header>
  );
}
