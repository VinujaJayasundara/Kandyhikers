import { Users } from "lucide-react";
import { site } from "@/data/site";

/** Small info box shown next to the enquiry buttons on every place and tour page. */
export function GroupSizeNote({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-xl bg-sand/50 px-4 py-3 ${className}`}>
      <p className="flex items-center gap-2 text-sm font-semibold">
        <Users className="h-4 w-4 text-moss" aria-hidden /> Group size
      </p>
      <dl className="mt-2 space-y-1 text-xs">
        {site.groupSizes.map((g) => (
          <div key={g.area} className="flex justify-between gap-3">
            <dt className="text-muted">{g.area}</dt>
            <dd className="font-semibold">{g.size}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
