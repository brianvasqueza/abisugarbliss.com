"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { unsplashImage } from "@/lib/images";

type ImageTileProps = {
  id: string;
  label: string;
  className?: string;
  style?: CSSProperties;
  imgClass?: string;
  w?: number;
  position?: CSSProperties["objectPosition"];
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
};

export default function ImageTile({
  id,
  label,
  className = "",
  style = {},
  imgClass = "",
  w = 1000,
  position = "center",
  loading = "lazy",
  fetchPriority = "auto",
}: ImageTileProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");
  const priority = loading === "eager" || fetchPriority === "high";
  const src = id.startsWith("/") ? id : unsplashImage(id, w);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;

    if (img.complete) {
      setStatus(img.naturalWidth > 0 ? "ok" : "error");
    }
  }, [src]);

  return (
    <div className={`asb-tile ${className}`} data-status={status} style={style}>
      <div className="asb-tile-ph" aria-hidden="true">
        <span className="asb-tile-orn">✦</span>
        <span className="asb-tile-label">{label}</span>
      </div>
      <Image
        ref={imgRef}
        src={src}
        alt={label}
        fill
        priority={priority}
        loading={priority ? undefined : loading}
        fetchPriority={fetchPriority}
        decoding="async"
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 1000px"
        className={imgClass}
        style={{ objectPosition: position }}
        onLoad={() => setStatus("ok")}
        onError={() => setStatus("error")}
      />
    </div>
  );
}
