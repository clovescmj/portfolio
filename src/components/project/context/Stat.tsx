import type { Stat as StatData } from "@/content/projects";

/**
 * One big number with its label and an optional comparison note.
 *
 * In the document the term comes first (`dt`: the label, then its values), which is the
 * order a screen reader needs ("Bounce rate: 82%, 66% on Desktop"); `order-*` puts the
 * big number on top visually, as designed.
 */
export function Stat({ value, label, note }: StatData) {
  return (
    <div className="flex flex-col">
      <dt className="text-label text-ink order-2">{label}</dt>
      <dd className="text-section text-ink order-1">{value}</dd>
      {note && <dd className="text-caption text-ink-caption order-3">{note}</dd>}
    </div>
  );
}
