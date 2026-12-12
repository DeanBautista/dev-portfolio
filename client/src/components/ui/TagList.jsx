export default function TagList({ items, itemClass = "bg-card", className = "" }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((tag) => (
        <li
          key={tag}
          className={`rounded-full border-2 border-ink px-3 py-[5px] font-mono text-xs font-medium ${itemClass}`}
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}