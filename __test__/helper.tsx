import { render, RenderResult } from "@testing-library/react";
import { AppHeader, AppSidebar, SidebarProvider } from "@/src/components";
import Providers from "@/src/contexts/Providers";

export const renderWithContexts = (
  children: React.ReactNode,
  options?: { isPrivateLayout?: boolean; includeSideBar?: boolean }
): RenderResult => {
  if (options?.isPrivateLayout)
    return render(
      <Providers>
        <SidebarProvider>
          {options?.includeSideBar && (
            <AppSidebar appVersion={process.env.npm_package_version} />
          )}
          <main className="w-full">
            {options?.includeSideBar && <AppHeader />}
            <section className="w-full p-5">{children}</section>
          </main>
        </SidebarProvider>
      </Providers>
    );

  return render(<Providers>{children}</Providers>);
};
