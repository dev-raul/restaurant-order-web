"use client";

import { useCallback } from "react";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

type ParamsPayload = { name: string; value?: string }[];

export function useQueryParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const createQueryString = useCallback(
    (payload: ParamsPayload) => {
      const params = new URLSearchParams(searchParams.toString());

      payload.forEach(({ name, value }) => {
        if (!!value) params.set(name, value);
        else params.delete(name);
      });

      return params.toString();
    },
    [searchParams],
  );

  const getPathnameWithParams = useCallback(
    (payload: ParamsPayload) => {
      const params = createQueryString(payload);

      return `${pathname}?${params}`;
    },
    [pathname, createQueryString],
  );

  const setQueryParams = useCallback(
    (payload: ParamsPayload) => {
      router.push(getPathnameWithParams(payload));
    },
    [router, getPathnameWithParams],
  );

  const removeQueryParams = useCallback(
    (names: string[]) => {
      const data = names.map<ParamsPayload[0]>((i) => ({
        name: i,
        value: undefined,
      }));

      router.push(getPathnameWithParams(data));
    },
    [router, getPathnameWithParams],
  );

  return {
    pathname,
    getPathnameWithParams,
    setQueryParams,
    removeQueryParams,
    createQueryString,
    searchParams,
  };
}
