import useBadgePhysics from "../../hooks/useBadgePhysics";
import BadgeFront from "./BadgeFront";
import BadgeBack from "./BadgeBack";

export default function LanyardBadge() {
  const { swingRef, flipped, dragging, hintGone, flipProps } = useBadgePhysics();

  return (
    <div className="pointer-events-none absolute top-0 right-(--pad) z-4 h-full w-[calc((100%_-_2*var(--pad)_-_4vw)*.425)] *:pointer-events-auto max-[900px]:relative max-[900px]:top-auto max-[900px]:right-auto max-[900px]:mx-auto max-[900px]:mt-14 max-[900px]:h-[740px] max-[900px]:w-full">
      {/* strap */}
      <div
        aria-hidden="true"
        className="absolute -top-1 left-1/2 z-1 -ml-[22px] flex h-[122px] w-11 animate-lanyard-drop items-center justify-center overflow-hidden rounded-[0_0_6px_6px] border-3 border-ink bg-peach"
      >
        <span className="font-mono text-[10px] font-semibold tracking-[3px] whitespace-nowrap [writing-mode:vertical-rl]">
          DEAN PAOLO BAUTISTA • FULL STACK •
        </span>
      </div>

      {/* swinging badge */}
      <div ref={swingRef} className="absolute top-[100px] left-1/2 z-2 -ml-[145px] w-[290px] origin-[50%_8px] animate-lanyard-drop will-change-transform">
        <div className="relative z-3 mx-auto -mb-2 h-[26px] w-[34px] rounded-t-lg rounded-b-sm bg-ink after:absolute after:inset-x-2.5 after:inset-y-[7px] after:rounded-sm after:border-3 after:border-bg" />

        <div
          {...flipProps}
          tabIndex={0}
          role="button"
          aria-pressed={flipped}
          aria-label="Developer ID badge. Press Enter to flip and see contact links."
          className={`flip touch-pan-y rounded-[26px] outline-offset-[6px] select-none ${
            flipped ? "is-flipped" : ""
          } ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
        >
          <div className="flip-inner relative">
            <BadgeFront flipped={flipped} />
            <BadgeBack flipped={flipped} />
          </div>
        </div>

        <p
          aria-hidden="true"
          className={`mt-[22px] animate-fade-up text-center font-mono text-[11px] font-medium tracking-[2px] text-muted uppercase transition-opacity duration-400 [animation-delay:1300ms] ${
            hintGone ? "opacity-0" : ""
          }`}
        >
          drag me · tap to flip
        </p>
      </div>
    </div>
  );
}