import Box from "../ui/Box";
import LevelBadge from "../ui/LevelBadge";

const tones = {
  sky: "bg-sky",
  peach: "bg-peach",
  lav: "bg-lav",
  mint: "bg-mint",
};

export default function StackColumn({ title, tag, tone, items }) {
  return (
    <Box alt className="overflow-hidden p-6">
      <div
        className={`-mx-6 -mt-6 mb-5 flex items-center justify-between border-b-3 border-ink px-6 py-4 ${tones[tone]}`}
      >
        <h3 className="font-serif text-2xl">{title}</h3>
        <span className="font-mono text-xs font-medium tracking-[.5px]">{tag}</span>
      </div>

      <ul>
        {items.map(({ name, level }) => (
          <li
            key={name}
            className="flex items-center justify-between border-b-2 border-dashed border-ink/35 py-2.5 font-medium last:border-b-0"
          >
            {name}
            <LevelBadge level={level} />
          </li>
        ))}
      </ul>
    </Box>
  );
}