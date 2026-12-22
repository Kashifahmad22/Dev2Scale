import { Check } from "lucide-react";
import { ownershipChecklist } from "@/data/ownership";

/** Ownership and hand-over checklist: a table from `sm` up, stacked rows on phones. */
export function OwnershipTable() {
  return (
    <table className="block w-full overflow-hidden rounded-xl border border-line bg-card text-left sm:table sm:border-separate sm:border-spacing-0">
      <caption className="sr-only">What you own and what you receive at hand-over</caption>
      <thead className="sr-only sm:not-sr-only sm:table-header-group">
        <tr className="text-sm text-ink-muted">
          <th scope="col" className="bg-paper/60 px-6 py-3 font-medium">Asset</th>
          <th scope="col" className="bg-paper/60 px-6 py-3 font-medium">Where it lives</th>
          <th scope="col" className="bg-paper/60 px-6 py-3 font-medium">What you receive</th>
        </tr>
      </thead>
      <tbody className="block sm:table-row-group">
        {ownershipChecklist.map((o) => (
          <tr key={o.asset} className="block border-t border-line p-4 first:border-t-0 sm:table-row sm:p-0">
            <th scope="row" className="block font-semibold text-ink sm:table-cell sm:border-t sm:border-line sm:px-6 sm:py-3.5">
              {o.asset}
            </th>
            <td className="mt-1 block text-support text-ink-soft sm:table-cell sm:border-t sm:border-line sm:px-6 sm:py-3.5">{o.held}</td>
            <td className="mt-1 block text-support text-ink sm:table-cell sm:border-t sm:border-line sm:px-6 sm:py-3.5">
              <span className="flex gap-2.5">
                <Check size={16} aria-hidden className="mt-1 flex-none text-success" />
                {o.handover}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
