const marks = ["bg-sky", "bg-peach", "bg-mint"];

export default function Highlights({ items, row = false }) {
  return (
    <ul className={`grid ${row ? "grid-cols-3 gap-[22px] max-[900px]:grid-cols-1" : "gap-[18px]"}`}>
      {items.map(({ title, text }, i) => (
        <li
          key={title}
          className="rounded-[20px] border-3 border-ink bg-bg p-6 transition duration-200 hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-[6px_6px_0_var(--color-ink)]"
        >
          <span
            aria-hidden="true"
            className={`mb-4 block h-2 w-[34px] rounded-full border-2 border-ink ${marks[i % marks.length]}`}
          />
          <h3 className="mb-2 font-serif text-2xl leading-[1.15]">{title}</h3>
          <p className="text-[15px] text-muted">{text}</p>
        </li>
      ))}
    </ul>
  );
}