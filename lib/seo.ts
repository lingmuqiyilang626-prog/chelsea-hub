import type { Metadata } from "next";

export const origin = "https://chelsea-hub.vercel.app";

export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title: path === "/" ? title : title + " | Chelsea Hub",
    description,
    alternates: { canonical: path },
    openGraph: {
      title, description, siteName: "Chelsea Hub", locale: "ja_JP",
      type: "website", url: path,
    },
    ...(path === "/search" && { robots: { index: false, follow: true } }),
  };
}
