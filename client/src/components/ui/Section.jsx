export default function Section({ id, alt = false, children }) {
  return (
    <section
      id={id}
      className={`border-t-3 border-ink px-(--pad) py-[110px] max-[900px]:py-20 ${alt ? "bg-card" : ""}`}
    >
      <div className="mx-auto max-w-[1180px]">{children}</div>
    </section>
  );
}