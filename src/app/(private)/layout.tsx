import { AppHeader, AppSidebar, SidebarProvider } from "@/src/components";

export default function PrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider isSheetMode defaultOpen={false}>
      <AppSidebar appVersion={process.env.npm_package_version} />
      <main className="w-full">
        <AppHeader />
        <section className="w-full mt-[75px]">{children}</section>
      </main>
    </SidebarProvider>
  );
}
