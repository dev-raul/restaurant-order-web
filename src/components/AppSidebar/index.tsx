"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LogOut } from "lucide-react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../ui";
import { useAuth } from "@/src/hooks";
import { getAcronym } from "@/src/utils";

const items = [
  {
    title: "Home",
    url: "/",
    regexs: [/^\/$/, /^\/page-builder\/[\s\S]*$/],
    Icon: Home,
  },
];

export function AppSidebar({ appVersion }: { appVersion?: string }) {
  const pathname = usePathname();
  const { user, onSignOut } = useAuth();

  return (
    <Sidebar>
      <SidebarHeader className="flex flex-col items-center justify-center">
        <img src="/logo-inverted.svg" alt="Logo" />

        <div className="flex md:hidden flex-row items-center gap-2 mb-5">
          <Avatar color="#000" className="w-[45px] h-[45px]">
            {user?.image && (
              <AvatarImage src={user?.image} alt="Imagem do perfil" />
            )}
            <AvatarFallback className="bg-sidebar-accent">
              {getAcronym(user?.name)}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <p className="font-bold text-base">{user?.givenName}</p>
            <p className="font-normal text-sm">{user?.email}</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {items.map(({ Icon, title, regexs, url }) => {
            const isActive = regexs.some((i) => i.test(pathname));
            return (
              <SidebarMenuItem key={title}>
                <SidebarMenuButton isActive={isActive} asChild size="lg">
                  <Link href={url}>
                    <Icon className="w-[24px]! h-[24px]!" />
                    <span>{title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <section
          data-testid="side-bar-sign-out"
          onClick={onSignOut}
          className="flex flex-row gap-2 items-center p-2 font-semibold text-destructive cursor-pointer"
        >
          <LogOut className="w-[24px]! h-[24px]!" />
          <span>Sair</span>
        </section>

        <span className="px-2 font-semibold text-sidebar-accent-foreground">
          Versão {appVersion}
        </span>
      </SidebarFooter>
    </Sidebar>
  );
}
