"use client";

import { makePage } from "@keystatic/next/ui/app";
import config from "../../keystatic.config";

const Dashboard = makePage(config);

export default function KeystaticApp() {
  // The site adds a slash to the end of every address (trailingSlash in next.config.ts), which the
  // dashboard reads as an extra, empty step: drop it before the dashboard reads the address.
  if (typeof window !== "undefined" && /.\/$/.test(window.location.pathname)) {
    const { pathname, search, hash } = window.location;
    window.history.replaceState(null, "", pathname.replace(/\/+$/, "") + search + hash);
  }
  return <Dashboard />;
}
