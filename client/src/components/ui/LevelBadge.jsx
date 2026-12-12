const levels = {
  daily: { label: "Daily", style: "bg-ink text-bg" },
  used: { label: "Used", style: "" },
};

export default function LevelBadge({ level }) {
  const { label, style } = levels[level];

  return (
    <span
      className={`rounded-full border-2 border-ink px-2 py-[3px] font-mono text-[10px] font-medium tracking-[1px] uppercase ${style}`}
    >
      {label}
    </span>
  );
}