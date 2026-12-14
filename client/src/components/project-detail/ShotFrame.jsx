import Screenshot from "../ui/Screenshot";

export default function ShotFrame({ image, tone = "sky", big = false, className = "" }) {
  const shadow = big
    ? "shadow-[10px_10px_0_var(--color-ink)] max-[600px]:shadow-[6px_6px_0_var(--color-ink)]"
    : "shadow-[8px_8px_0_var(--color-ink)] max-[600px]:shadow-[6px_6px_0_var(--color-ink)]";

  return (
    <figure className={`rounded-[22px] border-3 border-ink bg-card p-4 ${shadow} ${className}`}>
      <Screenshot src={image.src} alt={image.alt} label={image.label} tone={tone} />
      {image.caption && (
        <figcaption className="px-1 pt-3.5 pb-0.5 font-mono text-xs font-medium tracking-[.5px] text-muted">
          {image.caption}
        </figcaption>
      )}
    </figure>
  );
}