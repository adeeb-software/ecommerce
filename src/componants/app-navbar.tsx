import { Button } from "@/components/ui/button";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
export default function Navbar() {
  return (
    <header className="w-full border-b bg-background">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <div className="text-lg font-bold">E-Commerce</div>
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Menu</NavigationMenuTrigger>

              <NavigationMenuContent>
                <ul className="grid gap-2 p-4 w-50">
                  <li>
                    <NavigationMenuLink href="/">Main</NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink href="/products">
                      products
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
      </div>
    </header>
  );
}
