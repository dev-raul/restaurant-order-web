"use client";

import React from "react";
import { usePathname } from "next/navigation";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../ui";
export function AppBreadcrumb() {
  const pathname = usePathname();

  const breadcrumb = React.useMemo(() => {
    const mapperBreadcrumbByRoute = [
      {
        regex: /^\/page-builder\/register[\s\S]*$/,
        breadcrumbs: [
          { title: "Páginas", url: "/" },
          { title: "Adicionar", url: pathname },
        ],
      },
      {
        regex: /^\/page-builder\/[\s\S]*$/,
        breadcrumbs: [
          { title: "Páginas", url: "/" },
          { title: "Editor", url: pathname },
        ],
      },
    ];

    return mapperBreadcrumbByRoute?.find((i) => i.regex.test(pathname));
  }, [pathname]);

  if (!breadcrumb) return null;

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {breadcrumb.breadcrumbs.map((item, index) => {
          if (index === breadcrumb.breadcrumbs?.length - 1)
            return (
              <React.Fragment key={item.url}>
                {index > 0 && <BreadcrumbSeparator />}
                <BreadcrumbItem>
                  <BreadcrumbPage>{item.title}</BreadcrumbPage>
                </BreadcrumbItem>
              </React.Fragment>
            );

          return (
            <React.Fragment key={item.url}>
              {index > 0 && <BreadcrumbSeparator />}
              <BreadcrumbItem>
                <BreadcrumbLink href={item.url}>{item.title}</BreadcrumbLink>
              </BreadcrumbItem>
            </React.Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
