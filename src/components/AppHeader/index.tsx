"use client";

import React from "react";
import { LogOutIcon } from "lucide-react";

import { useAuth } from "@/src/hooks";
import { getAcronym } from "@/src/utils";

import { AppBreadcrumb } from "../AppBreadcrumb";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Button,
  Separator,
  SidebarTrigger,
} from "../ui";

export function AppHeader() {
  const { user, onSignOut } = useAuth();

  return (
    <header className="w-full fixed bg-background z-20 flex flex-row items-center justify-between py-3 px-4 border-b">
      <div className="flex flex-row items-center">
        <SidebarTrigger>
          <Separator
            orientation="vertical"
            className="mx-2 data-[orientation=vertical]:h-4"
          />
          <h1 className="text-base font-medium flex flex-row items-center gap-3">
            <img width={20} height={20} src="/favicon.svg" alt="Logo" />
            Restaurant Order
          </h1>
        </SidebarTrigger>
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />
        <div className="hidden md:block">
          <AppBreadcrumb />
        </div>
      </div>

      <div className="hidden md:flex flex-row items-center gap-4">
        <div className="flex flex-row items-center gap-2">
          <Avatar className="w-[45px] h-[45px]">
            {user?.image && (
              <AvatarImage src={user?.image} alt="Imagem do perfil" />
            )}
            <AvatarFallback>{getAcronym(user?.name)}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <p className="font-bold text-base">{user?.givenName}</p>
            <p className="font-normal text-sm">{user?.email}</p>
          </div>
        </div>

        <Button
          variant="ghost"
          size="small"
          fullWidth={false}
          className="gap-2 text-status-danger hover:text-status-danger"
          data-testid="app-header-btn-logout"
          onClick={onSignOut}
        >
          Sair
          <LogOutIcon />
        </Button>
      </div>
    </header>
  );
}
