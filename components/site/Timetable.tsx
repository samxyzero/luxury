import type { BusinessHour } from "@/types/content";
import { isClosed, spokenRange } from "@/lib/format";

interface TimetableProps {
  hours: BusinessHour[];
  /** Visible heading for the table, or a hidden caption when the section already has one. */
  caption?: string;
  isCaptionHidden?: boolean;
  /** Smaller type for a narrow column (the footer, the menu drawer). */
  isCompact?: boolean;
  /** Paper ink, for the navy ground of the footer and the menu. */
  isOnInk?: boolean;
}

/**
 * The days the door is open, as a ruled table under an ink rule: the day in
 * the small serif, the hours in the body face, a closed day muted rather than
 * struck through.
 */
export default function Timetable({ hours, caption = "Opening hours", isCaptionHidden, isCompact, isOnInk }: TimetableProps) {
  return (
    <table className="w-full border-collapse text-left">
      <caption className={isCaptionHidden ? "visually-hidden" : `pb-3 text-left text-sm ${isOnInk ? "text-on-ink-2" : "text-muted"}`}>
        {caption}
      </caption>
      <tbody className={isOnInk ? "ruled-on-ink" : "ruled"}>
        {hours.map((row) => {
          const closed = isClosed(row.time);
          return (
            <tr key={row.day} className={isOnInk ? (closed ? "text-on-ink-2" : "text-paper") : closed ? "text-muted" : "text-ink"}>
              <th scope="row" className={`pr-6 align-baseline font-display font-normal ${isCompact ? "py-3 text-base" : "py-4 text-lg"}`}>
                {spokenRange(row.day)}
              </th>
              <td className={`num text-right align-baseline text-sm whitespace-nowrap ${isCompact ? "py-3" : "py-4"}`}>{spokenRange(row.time)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
