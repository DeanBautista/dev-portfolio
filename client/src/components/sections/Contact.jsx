import { useState } from "react";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { contact, socialLinks, links } from "../../data/portfolio";

export default function Contact() {

  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the mailto link still works */
    }
  };

  return (
    <section id="contact" className="border-t-3 border-ink bg-ink px-(--pad) pt-[120px] pb-10 text-bg">
      <div className="mx-auto max-w-[1180px]">
        <SectionHeading no="06" label="Contact" dark />

        <Reveal>
          <h2 className="mb-7 font-serif text-[length:clamp(44px,7vw,104px)] leading-none">
            Let's build{" "}
        <span className="inline-block -rotate-[2.5deg] animate-wobble rounded-2xl border-3 border-bg bg-peach px-[.16em] text-ink shadow-[5px_5px_0_var(--color-bg)]">
            something.
        </span>
          </h2>

          <p className="mb-9 max-w-[560px] text-[19px] leading-[1.7] text-[#D9D9E6]">{contact.lead}</p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={links.email}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-3.5 rounded-[18px] border-3 border-bg bg-bg px-[30px] py-5 font-mono text-[length:clamp(15px,2vw,22px)] font-medium break-all text-ink transition duration-200 hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-[7px_7px_0_var(--color-peach)]"
            >
              {contact.email} <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-live="polite"
              className="cursor-pointer rounded-[14px] border-2 border-bg px-5 py-[18px] font-mono text-sm font-medium transition duration-200 hover:bg-bg hover:text-ink"
            >
              {copied ? "Copied ✓" : "Copy email"}
            </button>
          </div>
        </Reveal>

        <Reveal
          as="nav"
          aria-label="Social links"
          className="mt-16 grid grid-cols-4 border-t-2 border-bg max-[900px]:grid-cols-2 max-[600px]:grid-cols-1"
        >
          {socialLinks.map(({ label, href, icon, external, download }, i) => (
            <a
              key={label}
              href={href}
              className={`flex items-center justify-between border-b-2 border-bg py-[22px] pr-1 font-semibold transition-all duration-200 hover:bg-bg hover:pl-[22px] hover:text-ink ${
                i === 0 ? "pl-1" : "border-l-2 pl-[22px] max-[600px]:border-l-0 max-[600px]:pl-1"
              } ${i === 2 ? "max-[900px]:border-l-0 max-[900px]:pl-1" : ""}`}
              {...(external && { target: "_blank", rel: "noopener" })}
              {...(download && { download: true })}
            >
              {label}
              <span className="font-mono text-xs font-medium tracking-[.5px] opacity-70">{icon}</span>
            </a>
          ))}
        </Reveal>

        <footer className="mt-20 flex flex-wrap justify-between gap-5 font-mono text-xs font-medium text-[#B9B9CC]">
          <span>© {new Date().getFullYear()} Dean Paolo Bautista</span>
          <span>Designed & built by me</span>
          <a href="#" className="underline-offset-4 hover:underline">Back to top ↑</a>
        </footer>
      </div>
    </section>
  );
}