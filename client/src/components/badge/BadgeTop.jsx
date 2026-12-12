export default function BadgeTop({ left, right }) {
  return (
    <div className="relative flex items-end justify-between border-b-3 border-ink bg-lav px-5 pt-[26px] pb-2.5">
      <i className="absolute top-[9px] left-1/2 -ml-[26px] h-[11px] w-[52px] rounded-full border-3 border-ink bg-bg" />
      <b className="font-mono text-[11px] font-medium tracking-[1.5px]">{left}</b>
      <b className="font-mono text-[11px] font-medium tracking-[1.5px]">{right}</b>
    </div>
  );
}