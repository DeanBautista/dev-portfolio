import { socialLinks } from "../../data/portfolio";

export default function DetailFooter() {
  const links = socialLinks.filter((l) => l.label !== "Resume");

  return (
    <footer className="bg-ink py-7 text-bg">
      <div className="mx-auto flex max-w-[1080px] flex-wrap items-center justify-between gap-4 px-(--pad)">
        <p className="font-semibold">Like what you see?</p>
        <div className="flex flex-wrap gap-2.5">
          {links.map(({ label, href, external }) => (
            <a
              key={label}
              href={href}
              className="rounded-xl border-2 border-bg px-[18px] py-[9px] font-semibold transition-colors duration-200 hover:bg-bg hover:text-ink"
              {...(external && { target: "_blank", rel: "noopener" })}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}