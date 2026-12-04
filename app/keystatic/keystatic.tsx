"use client";

// The address ends in a slash on this site; scripts/patch-keystatic.mjs makes the dashboard ignore it.
import { makePage } from "@keystatic/next/ui/app";
import config from "../../keystatic.config";

export default makePage(config);
