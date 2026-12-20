import { Users } from "lucide-react";

/** Trips that take groups of 1 to 12. Only these show the group-size box. */
export const largeGroupTrips = ["hanthana-mountain-range", "alagalla-mountain", "sacred-kandy-tour"];

/** Small info box shown next to the enquiry buttons on the trips above. */
export function GroupSizeNote({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-xl bg-sand/50 px-4 py-3 ${className}`}>
      <p className="flex items-center justify-between gap-3 text-sm">
        <span className="flex items-center gap-2 font-semibold">
          <Users className="h-4 w-4 text-moss" aria-hidden /> Group size
        </span>
        <span className="font-semibold">1–12 people</span>
      </p>
    </div>
  );
}
