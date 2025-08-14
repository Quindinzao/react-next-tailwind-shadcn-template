/* eslint-disable @next/next/no-html-link-for-pages */
// Components/UI
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuContent,
} from "@/components/ui/navigation-menu";

export default function Header() {
  return (
    <header className="flex justify-between items-center mb-12">
      <h1 className="text-3xl font-bold">Meu Template</h1>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger className="cursor-pointer">Menu</NavigationMenuTrigger>
            <NavigationMenuContent className="flex flex-col p-4 space-y-2 cursor-pointer">
              <a href="/">Home</a>
              <a href="/showcase">Vitrine</a>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </header>
  )
}