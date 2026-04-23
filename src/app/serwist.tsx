"use client";

import { SerwistProvider as SerwistProviderBase } from "@serwist/next/react";
import type { SerwistProviderProps } from "@serwist/next/react";

export type AppSerwistProviderProps = Omit<SerwistProviderProps, "swUrl"> & {
  swUrl?: string;
};

export function SerwistProvider({
  swUrl = "/sw.js",
  disable = process.env.NODE_ENV !== "production",
  ...props
}: AppSerwistProviderProps) {
  return <SerwistProviderBase swUrl={swUrl} disable={disable} {...props} />;
}

