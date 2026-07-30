/**
 * GSAP entrypoint for client components.
 * Import from here so plugins register once and SSR stays safe.
 *
 * Usage (client component only):
 * import { gsap, useGSAP } from "@/lib/gsap";
 */
"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export { gsap, useGSAP };
export default gsap;
