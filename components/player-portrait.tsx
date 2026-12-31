"use client";

import Image from "next/image";
import { useState } from "react";
import portraits from "@/data/portraits.json";

const licenses: Record<string, string> = {
  "CC0": "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
};

const base = "https://upload.wikimedia.org/wikipedia/commons/";

type Props = { slug: string; initials: string; large?: boolean };

export function PlayerPortrait(props: Props) {
  return <Portrait key={props.slug} {...props} />;
}

function Portrait({ slug, initials, large = false }: Props) {
  const photo = Object.hasOwn(portraits, slug) ? portraits[slug as keyof typeof portraits] : null;
  const [failed, setFailed] = useState(false);
  const [original, setOriginal] = useState(false);
  if (!photo || failed) {
    return <span aria-hidden="true" className={large ? "text-8xl font-black text-white/90 sm:text-9xl" : "text-6xl font-black text-white/90"}>{initials}</span>;
  }

  const { file, author, license, width } = photo;
  const name = file.split("/").pop();
  const source = `https://commons.wikimedia.org/wiki/File:${name}`;
  const thumbnail = width > 500 && !original;
  const src = thumbnail ? `${base}thumb/${file}/500px-${name}` : base + file;
  return (
    <>
      <Image key={src} src={src} alt="" fill unoptimized referrerPolicy="no-referrer"
        className="object-cover object-top"
        onError={() => thumbnail ? setOriginal(true) : setFailed(true)} />
      <span className="absolute inset-x-2 bottom-2 w-fit max-w-[95%] rounded bg-black/80 px-2 py-1 text-xs text-white">
        {large ? (
          <>
            <a className="underline" href={source}>写真提供 {author}</a>
            {" · "}
            <a className="underline" href={licenses[license] ?? source}>{license === "PD" ? "Public Domain" : license}</a>
            {" · 一部を表示"}
          </>
        ) : `${author} · ${license}`}
      </span>
    </>
  );
}
