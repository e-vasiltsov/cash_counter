import type { ReactNode } from "react";
import type { Currency } from "@/data/currencies";

/** Flag, code, localized name and symbol, with a trailing accessory (check, badge, total…). */
export function CurrencyRow({
  currency,
  name,
  flagSize = 28,
  accessory,
}: {
  currency: Currency;
  name: string;
  flagSize?: number;
  accessory?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3.5">
      <span className="flex w-10 shrink-0 justify-center leading-none" style={{ fontSize: flagSize }}>
        {currency.flag}
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-0.5 text-start">
        <span className="text-[17px] font-semibold">{currency.code}</span>
        <span className="truncate text-xs text-label-secondary">{name}</span>
      </span>
      <span className="min-w-7 text-end text-[15px] text-label-secondary">{currency.symbol}</span>
      {accessory}
    </div>
  );
}

/** iOS inset-grouped list container. */
export function GroupedList({ children, header }: { children: ReactNode; header?: ReactNode }) {
  return (
    <section className="px-4 py-3">
      {header && <div className="px-4 pb-2 text-[15px] text-label-secondary">{header}</div>}
      <ul className="overflow-hidden rounded-[10px] bg-bg-secondary">{children}</ul>
    </section>
  );
}

export const groupedRowClass =
  "relative block w-full px-4 text-start after:absolute after:inset-x-0 after:start-[70px] after:bottom-0 after:h-px after:bg-separator last:after:hidden";
