"use client";

import { CircleMinus, CirclePlus } from "lucide-react";
import { useState } from "react";
import { count as countOf, MAX_COUNT, subtotal as subtotalOf, type Ledger } from "@/domain/ledger";
import { hapticTap } from "@/lib/haptics";
import { useI18n } from "@/i18n/useI18n";
import type { LedgerActions } from "@/state/ledger-store";

const MAX_DIGITS = 9;

/** `value ×  (−) [count] (+)  = subtotal` */
export function DenominationRow({
  ledger,
  actions,
  code,
  denomination,
}: {
  ledger: Ledger;
  actions: LedgerActions;
  code: string;
  denomination: number;
}) {
  const { format } = useI18n();
  const count = countOf(ledger, code, denomination);
  const subtotal = subtotalOf(ledger, code, denomination);
  // While typing, show exactly what was typed; otherwise mirror the stored count.
  const [draft, setDraft] = useState<string | null>(null);

  return (
    <div role="row" className="grid grid-cols-3 items-center border-b border-separator/40 py-1.5" dir="ltr">
      <div role="cell" className="flex items-center justify-end gap-1">
        <span className="text-[17px] font-semibold">{format(denomination)}</span>
        <span className="px-2 text-xl text-label-secondary">×</span>
      </div>

      <div role="cell" className="flex items-center justify-center">
        <button
          type="button"
          aria-label={`− ${format(denomination)}`}
          onClick={() => {
            if (count > 0) hapticTap();
            actions.decrement(code, denomination);
          }}
          className={`flex size-11 shrink-0 items-center justify-center ${count > 0 ? "text-accent" : "text-label-secondary"}`}
        >
          <CircleMinus size={24} strokeWidth={1.6} />
        </button>
        <input
          inputMode="numeric"
          pattern="[0-9]*"
          aria-label={format(denomination)}
          value={draft ?? String(count)}
          onFocus={() => setDraft(String(count))}
          onBlur={() => setDraft(null)}
          onChange={(e) => {
            const digits = e.target.value.replace(/\D/g, "").slice(0, MAX_DIGITS).replace(/^0+(?=\d)/, "");
            setDraft(digits);
            actions.setCount(code, denomination, Number(digits) || 0);
          }}
          onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
          className="w-full min-w-0 max-w-[120px] rounded-lg bg-fill-tertiary px-2 py-1.5 text-center text-[17px] font-medium tabular-nums outline-none ring-accent transition-shadow duration-200 focus:ring-[1.5px]"
        />
        <button
          type="button"
          aria-label={`+ ${format(denomination)}`}
          onClick={() => {
            if (count < MAX_COUNT) hapticTap();
            actions.increment(code, denomination);
          }}
          className="flex size-11 shrink-0 items-center justify-center text-accent"
        >
          <CirclePlus size={24} strokeWidth={1.6} />
        </button>
      </div>

      <div role="cell" className="flex min-w-0 items-center gap-1">
        <span className="px-2 text-xl text-label-secondary">=</span>
        <span className={`truncate text-[17px] tabular-nums ${subtotal > 0 ? "font-semibold text-accent" : ""}`}>{format(subtotal)}</span>
      </div>
    </div>
  );
}
