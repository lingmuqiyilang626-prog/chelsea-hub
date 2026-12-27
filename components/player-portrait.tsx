"use client";

import Image from "next/image";
import { useState } from "react";

// Only add licensed files placed under public/players.
const photos: Record<string, { file: string; credit: string }> = {};

export function PlayerPortrait({ slug, initials, large = false }: {
  slug: string; initials: string; large?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const photo = photos[slug];
  if (!photo || failed) {
    return <span aria-hidden="true" className={large ? "text-8xl font-black text-white/90 sm:text-9xl" : "text-6xl font-black text-white/90"}>{initials}</span>;
  }
  return (
    <>
      <Image src={`/players/${photo.file}`} alt="" fill sizes={large ? "(min-width: 1024px) 400px, 100vw" : "(min-width: 1024px) 350px, 100vw"}
        className="object-cover object-top" onError={() => setFailed(true)} />
      <span className="absolute bottom-2 left-2 rounded bg-black/70 px-2 py-1 text-xs text-white">{photo.credit}</span>
    </>
  );
}
