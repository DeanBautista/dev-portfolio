import useLocalTime from "../../hooks/useLocalTime";
import { contactInfo } from "../../data/portfolio";

export default function BadgeInfo() {
  const { basedIn, timeZone, utc, languages, workSetup } = contactInfo;
  const time = useLocalTime(timeZone);

  return (
    <dl className="mt-auto grid grid-cols-[auto_1fr] gap-x-3.5 gap-y-[5px] border-t-2 border-dashed border-ink pt-3 font-mono text-xs font-medium">
      <dt className="text-muted">Based in</dt>
      <dd className="text-right">{basedIn}</dd>

      <dt className="text-muted">Timezone</dt>
      <dd className="flex items-center justify-end gap-1.5">
        <span>{utc}</span>
        <span>·</span>
        <span aria-hidden="true" className="size-2 rounded-full bg-emerald-500" />
        <span>{time}</span>
      </dd>

      <dt className="text-muted">Languages</dt>
      <dd className="text-right">{languages}</dd>

      <dt className="text-muted">Work setup</dt>
      <dd className="text-right">{workSetup}</dd>
    </dl>
  );
}