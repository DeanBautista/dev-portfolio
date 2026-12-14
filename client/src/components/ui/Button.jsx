import AppLink from "./AppLink";

const base =
  "inline-block rounded-[14px] border-2 border-ink px-[30px] py-[15px] font-semibold transition duration-200 hover:-translate-x-[3px] hover:-translate-y-[3px]";

const variants = {
  primary: "bg-ink text-white hover:shadow-[5px_5px_0_var(--color-peach)]",
  alt: "bg-transparent text-ink hover:bg-card hover:shadow-[5px_5px_0_var(--color-lav)]",
};

export default function Button({ href, variant = "primary", external, download, children }) {
  return (
    <AppLink
      href={href}
      className={`${base} ${variants[variant]}`}
      {...(external && { target: "_blank", rel: "noopener" })}
      {...(download && { download: true })}
    >
      {children}
    </AppLink>
  );
}