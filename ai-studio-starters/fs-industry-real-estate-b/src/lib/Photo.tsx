import type { ImgHTMLAttributes } from "react";
import { PHOTO_SOURCES } from "./photo-sources";

// <Photo name="hero.webp" alt="..." /> loads /images/hero.webp. If that file is not in
// the repo yet, it falls back once to the generated original listed in photo-sources.ts.
export function Photo({
  name,
  alt,
  ...rest
}: { name: string; alt: string } & ImgHTMLAttributes<HTMLImageElement>) {
  return (
    <img
      src={`${import.meta.env.BASE_URL ?? "/"}images/${name}`.replace(/\/\/images/, "/images")}
      alt={alt}
      decoding="async"
      onError={(e) => {
        const el = e.currentTarget;
        const remote = PHOTO_SOURCES[name];
        if (remote && el.dataset["fallback"] !== "1") {
          el.dataset["fallback"] = "1";
          el.src = remote;
        }
      }}
      {...rest}
    />
  );
}
