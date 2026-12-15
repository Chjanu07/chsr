/**
 * To use your own exported logo file instead of the built-in monogram:
 * 1. Put it in the `public` folder (e.g. public/logo.svg or public/logo.png)
 * 2. Set LOGO_SRC below to "/logo.svg" (or "/logo.png")
 */
const LOGO_SRC = "";

function Monogram({ size }: { size: number }) {
  return (
    <svg
      height={size}
      viewBox="0 0 150 110"
      fill="none"
      stroke="white"
      strokeWidth="12"
      strokeLinecap="butt"
      strokeLinejoin="miter"
      aria-hidden="true"
      style={{ width: "auto" }}
    >
      {/* C: large open curve that flows into the shared stem */}
      <path d="M 76 14 H 43 A 37 37 0 0 0 43 88 H 71" />
      {/* Shared central stem with hook */}
      <path d="M 52 65 H 60 A 11 11 0 0 1 71 76 V 104" />
      {/* R: bowl overlapping the C */}
      <path d="M 30 47 H 104 A 15.5 15.5 0 0 1 104 78 H 77" />
      {/* R: leg */}
      <path d="M 92 78 L 136 104" />
    </svg>
  );
}

export function Logo({ size = 40 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-3">
      {LOGO_SRC ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={LOGO_SRC} alt="CH & SR LLP" style={{ height: size, width: "auto" }} />
      ) : (
        <>
          <Monogram size={size} />
          <span className="text-xl font-semibold leading-none tracking-wide">
            CH &amp; SR
            <sup className="ml-1 align-super text-[0.5em] font-medium tracking-[0.2em] text-white/70">
              LLP
            </sup>
          </span>
        </>
      )}
    </span>
  );
}
