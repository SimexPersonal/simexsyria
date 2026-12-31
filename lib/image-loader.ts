"use client";

/** Points to the resized copies that scripts/package.mjs makes. In development the original is used. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (process.env.NODE_ENV !== "production") return `${src}?w=${width}`;
  return `/_img${src.replace(/\.\w+$/, "")}-${width}.webp`;
}
