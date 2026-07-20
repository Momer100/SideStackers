'use client';

import * as React from "react";
import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
  navigationMenuTriggerStyle
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

export function Navigation() {
  return (
    <NavigationMenu className="ml-auto flex-none">
      <NavigationMenuList className="justify-end gap-2">
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link href="/" className={cn(navigationMenuTriggerStyle(), "text-sm font-semibold rounded-full px-4 py-2 hover:bg-emerald-50 hover:text-emerald-700")}>
              Home
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link href="/blog" className={cn(navigationMenuTriggerStyle(), "text-sm font-semibold rounded-full px-4 py-2 hover:bg-emerald-50 hover:text-emerald-700")}>
              Blog
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link href="/products" className={cn(navigationMenuTriggerStyle(), "text-sm font-semibold rounded-full px-4 py-2 hover:bg-emerald-50 hover:text-emerald-700")}>
              Products
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link href="/tools" className={cn(navigationMenuTriggerStyle(), "text-sm font-semibold rounded-full px-4 py-2 hover:bg-emerald-50 hover:text-emerald-700")}>
              Tools
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
