"use client";

import { ChevronRight, CircleCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { currenciesByLastEdited, findCurrency } from "@/domain/ledger";
import { matchesCurrency, useI18n } from "@/i18n/useI18n";
import { useLedger } from "@/state/ledger-store";
import { CurrencyRow, GroupedList, groupedRowClass } from "./CurrencyRow";
import { SearchField } from "./SearchField";

/** Selected-currency card on Home, opening a searchable sheet to choose another currency. */
export function CurrencyPicker() {
  const { t, currencyName } = useI18n();
  const [ledger] = useLedger();
  const [open, setOpen] = useState(false);
  const currency = findCurrency(ledger.selectedCurrency)!;

  return (
    <>
      <div className="px-4 py-2.5">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          className="flex w-full items-center gap-3.5 rounded-[14px] bg-bg-secondary px-4 py-3.5 text-start"
        >
          <span className="text-4xl leading-none">{currency.flag}</span>
          <span className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="text-[17px] font-bold">{currency.code}</span>
            <span className="truncate text-[15px] text-label-secondary">{currencyName(currency.code)}</span>
          </span>
          <span className="min-w-8 text-end text-[22px] font-semibold text-accent">{currency.symbol}</span>
          <ChevronRight size={14} strokeWidth={3} className="text-accent rtl:rotate-180" />
        </button>
      </div>
      {open && <CurrencySheet onClose={() => setOpen(false)} title={t.selectCurrency} />}
    </>
  );
}

function CurrencySheet({ onClose, title }: { onClose: () => void; title: string }) {
  const { t, language, currencyName } = useI18n();
  const [ledger, actions] = useLedger();
  const [query, setQuery] = useState("");
  const currencies = currenciesByLastEdited(ledger).filter((c) => matchesCurrency(c, query, language));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="absolute inset-0 z-40 flex flex-col">
      <div aria-hidden onClick={onClose} className="absolute inset-0 bg-black/40" />
      <div
        role="dialog"
        aria-modal
        aria-label={title}
        className="relative mt-3 flex min-h-0 flex-1 animate-[sheet-up_0.3s_ease-out] flex-col overflow-hidden rounded-t-[10px] bg-bg"
      >
        <div className="flex items-center px-4 pt-3.5 pb-2">
          <span className="w-16" />
          <h2 className="flex-1 text-center text-[17px] font-semibold">{title}</h2>
          <button type="button" onClick={onClose} className="w-16 text-end text-[17px] font-semibold text-accent">
            {t.done}
          </button>
        </div>
        <div className="px-4 pb-1">
          <SearchField value={query} onChange={setQuery} placeholder={t.searchPrompt} />
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <GroupedList>
            {currencies.map((c) => (
              <li key={c.code}>
                <button
                  type="button"
                  onClick={() => {
                    actions.selectCurrency(c.code);
                    onClose();
                  }}
                  className={`${groupedRowClass} py-2`}
                >
                  <CurrencyRow
                    currency={c}
                    name={currencyName(c.code)}
                    accessory={
                      c.code === ledger.selectedCurrency ? (
                        <CircleCheck size={20} className="text-accent" fill="currentColor" stroke="var(--bg-secondary)" />
                      ) : (
                        <span className="w-5" />
                      )
                    }
                  />
                </button>
              </li>
            ))}
          </GroupedList>
        </div>
      </div>
    </div>
  );
}
