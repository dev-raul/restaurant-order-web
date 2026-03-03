"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/hooks";
import { ContentLoading } from "../ContentLoading";

interface PermissionGuardProps {
  children?: React.ReactNode;
}
export function PermissionGuard({ children }: PermissionGuardProps) {
  const router = useRouter();
  const { isLoadingSession } = useAuth();

  const loading = isLoadingSession;

  // useEffect(() => {
  //   if (!loading && !policies?.[policieType]) {
  //     router.replace("/forbidden");
  //   }
  // }, [policies, policieType, isLoadingSession]);

  if (loading) return <ContentLoading full />;

  return children;
}
