import { useRef } from "react";

export const tones = {
  sky: "bg-[repeating-linear-gradient(-45deg,var(--color-sky)_0_14px,#B5DBFF_14px_28px)]",
  skySoft: "bg-[repeating-linear-gradient(-45deg,#C9E4FF_0_14px,#BBDDFF_14px_28px)]",
  peach: "bg-[repeating-linear-gradient(-45deg,var(--color-peach)_0_14px,#FFC4B8_14px_28px)]",
  lav: "bg-[repeating-linear-gradient(-45deg,#E2D0EC_0_14px,#D8C2E4_14px_28px)]",
  mint: "bg-[repeating-linear-gradient(-45deg,var(--color-mint)_0_14px,#CBE8D1_14px_28px)]",
};

function Dots() {
  return (
    <>
      <i className="size-2.5 rounded-full border-2 border-ink bg-peach" />
      <i className="size-2.5 rounded-full border-2 border-ink bg-lav" />
      <i className="size-2.5 rounded-full border-2 border-ink bg-mint" />
    </>
  );
}

export default function Screenshot({ src, alt = "", label, tone = "sky" }) {
  const dialogRef = useRef(null);
  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  return (
    <>
      <div className={`relative aspect-[16/10] overflow-hidden rounded-2xl border-3 border-ink ${tones[tone]}`}>
        <div className="absolute inset-x-0 top-0 z-1 flex h-7 items-center gap-1.5 border-b-3 border-ink bg-card px-3">
          <Dots />
        </div>

        {src ? (
          <button
            type="button"
            onClick={open}
            aria-label={`Expand screenshot${alt ? `: ${alt}` : ""}`}
            className="group absolute inset-x-0 top-7 bottom-0 cursor-zoom-in"
          >
            <img src={src} alt={alt} className="block h-full w-full object-cover object-top" />
            <span className="absolute right-2 bottom-2 rounded-full border-2 border-ink bg-card px-2.5 py-1 font-mono text-[11px] font-medium opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              ⤢ Expand
            </span>
          </button>
        ) : (
          <div className="absolute inset-x-0 top-7 bottom-0 flex items-center justify-center font-mono text-xs font-medium">
            <span className="rounded-full border-2 border-ink bg-card px-3 py-[5px]">{label}</span>
          </div>
        )}
      </div>

      {src && (
        <dialog
          ref={dialogRef}
          onClick={(e) => e.target === e.currentTarget && close()}
          className="m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 backdrop:bg-ink/70 backdrop:backdrop-blur-sm"
        >
          <div className="animate-[pop_0.25s_ease-out] overflow-hidden rounded-2xl border-3 border-ink bg-card shadow-[8px_8px_0_var(--color-ink)]">
            <div className="flex h-9 items-center gap-1.5 border-b-3 border-ink bg-card px-3">
              <Dots />
              <span className="ml-2 min-w-0 flex-1 truncate font-mono text-[11px] font-medium text-muted">{alt}</span>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="grid size-6 shrink-0 cursor-pointer place-items-center rounded-full border-2 border-ink bg-peach font-mono text-xs font-semibold transition-transform hover:scale-110"
              >
                ✕
              </button>
            </div>
            <img
              src={src}
              alt={alt}
              className="block max-h-[calc(100vh-110px)] w-[min(1400px,94vw)] object-contain"
            />
          </div>
        </dialog>
      )}
    </>
  );
}