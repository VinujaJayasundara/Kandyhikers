import { photoCredits } from "@/data/photoCredits";

/** "Photo: Author, CC BY-SA 4.0, via Wikimedia Commons". Renders nothing for our own photos. */
export function PhotoCreditLine({ src, className = "" }: { src?: string; className?: string }) {
  const c = src ? photoCredits[src] : undefined;
  if (!c) return null;
  return (
    <p className={`text-[11px] text-muted ${className}`}>
      {c.note && <>{c.note}. </>}
      Photo:{" "}
      <a href={c.source} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
        {c.author}
      </a>
      ,{" "}
      {c.licenceUrl ? (
        <a href={c.licenceUrl} target="_blank" rel="noopener noreferrer license" className="underline-offset-2 hover:underline">
          {c.licence}
        </a>
      ) : (
        c.licence
      )}
      , via Wikimedia Commons
    </p>
  );
}
