import Reveal from "./Reveal";

const defaultShadow = "shadow-[8px_8px_0_var(--color-ink)] max-[600px]:shadow-[6px_6px_0_var(--color-ink)]";

export default function Box({ as, alt = false, shadow = defaultShadow, className = "", children, ...rest }) {
  return (
    <Reveal
      as={as}
      className={`rounded-[22px] border-3 border-ink ${shadow} ${alt ? "bg-bg" : "bg-card"} ${className}`}
      {...rest}
    >
      {children}
    </Reveal>
  );
}