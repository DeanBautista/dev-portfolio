export default function ImpactList({ items, itemClass = "" }) {
  return (
    <ul>
      {items.map((text) => (
        <li
          key={text}
          className={`grid grid-cols-[28px_1fr] gap-2.5 border-t-2 border-ink py-[13px] leading-[1.6] before:font-semibold before:content-['→'] last:border-b-2 ${itemClass}`}
        >
          <span>
            {text.split("**").map((part, i) =>
              i % 2 ? (
                <b key={i} className="rounded bg-sky px-1 font-semibold">
                  {part}
                </b>
              ) : (
                part
              )
            )}
          </span>
        </li>
      ))}
    </ul>
  );
}