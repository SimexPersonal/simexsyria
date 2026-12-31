import Image from "next/image";

const rise = 0.3244;
const step = 0.2424;
const band = 0.1908;

/** Three folded bands at the logo's own angle, with one picture showing through both halves. */
export function Fold({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  const bands = [0, 1, 2].map((n) => n * step);
  return (
    <div className="fold">
      <svg aria-hidden width="0" height="0" className="absolute">
        <clipPath id="fold-left" clipPathUnits="objectBoundingBox">
          {bands.map((y) => <polygon key={y} points={`0,${rise + y} 1,${y} 1,${y + band} 0,${rise + y + band}`} />)}
        </clipPath>
        <clipPath id="fold-right" clipPathUnits="objectBoundingBox">
          {bands.map((y) => <polygon key={y} points={`0,${y} 1,${rise + y} 1,${rise + y + band} 0,${y + band}`} />)}
        </clipPath>
      </svg>
      <div data-fold="-1" className="relative">
        <div className="fold-half fold-left h-full"><div><Image src={src} alt={alt} fill preload sizes={sizes} className="object-cover" /></div></div>
      </div>
      <div data-fold="1" className="relative">
        <div className="fold-half fold-right h-full"><div><Image src={src} alt="" fill sizes={sizes} className="object-cover" /></div></div>
      </div>
    </div>
  );
}
