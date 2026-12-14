import AppLink from "./AppLink";

export default function ArrowLink({ href, children, ...rest }) {
  return (
    <AppLink
      href={href}
      className="inline-flex items-center gap-2 border-b-2 border-ink pb-0.5 font-semibold transition-all duration-200 hover:gap-3.5"
      {...rest}
    >
      {children}
      <span aria-hidden="true">→</span>
    </AppLink>
  );
}