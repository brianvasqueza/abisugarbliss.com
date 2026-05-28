"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { unsplashImage } from "@/data/images";

type ImageTileProps = {
  id: string;
  label: string;
  className?: string;
  style?: CSSProperties;
  imgClass?: string;
  w?: number;
  position?: CSSProperties["objectPosition"];
};

export default function ImageTile({
  id,
  label,
  className = "",
  style = {},
  imgClass = "",
  w = 1000,
  position = "center",
}: ImageTileProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;

    if (img.complete) {
      setStatus(img.naturalWidth > 0 ? "ok" : "error");
    }
  }, [id, w]);

  return (
    <div className={`asb-tile ${className}`} data-status={status} style={style}>
      <div className="asb-tile-ph" aria-hidden="true">
        <span className="asb-tile-orn">✦</span>
        <span className="asb-tile-label">{label}</span>
      </div>
      <img
        ref={imgRef}
        src={unsplashImage(id, w)}
        alt={label}
        loading="lazy"
        decoding="async"
        className={imgClass}
        style={{ objectPosition: position }}
        onLoad={() => setStatus("ok")}
        onError={() => setStatus("error")}
      />
    </div>
  );
}
