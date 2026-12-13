"use client";

import { ChevronLeft, CircleMinus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { hasInAppHistory } from "@/components/AppShell";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { GroupedList } from "@/components/CurrencyRow";
import { HeaderBar } from "@/components/HeaderBar";
import { denominations, findCurrency } from "@/domain/ledger";
import { useI18n } from "@/i18n/useI18n";
import { useLedger } from "@/state/ledger-store";

/** Accepts "12.5" or "12,5"; anything that isn't a positive number is rejected. */
function parseDenomination(text: string): number | null {
  const normalized = text.trim().replace(",", ".");
  if (!/^\d*\.?\d+$|^\d+\.$/.test(normalized)) return null;
  const value = Number(normalized);
  return value > 0 ? value : null;
}

export function EditDenominationsScreen({ code }: { code: string }) {
  const { t, format } = useI18n();
  const [ledger, actions] = useLedger();
  const router = useRouter();
  const [text, setText] = useState("");
  const [toRemove, setToRemove] = useState<number | null>(null);
  const currency = findCurrency(code)!;
  const parsed = parseDenomination(text);
  const list = denominations(ledger, code);

  const goBack = () => (hasInAppHistory() ? router.back() : router.push("/denominations/"));

  const add = () => {
    if (parsed === null) return;
    actions.addDenomination(code, parsed);
    setText("");
  };

  return (
    <>
      <HeaderBar
        title={`${t.edit} ${currency.flag} ${currency.code}`}
        leading={
          <button type="button" aria-label="Back" onClick={goBack} className="flex size-11 items-center justify-center text-accent">
            <ChevronLeft size={28} className="rtl:rotate-180" />
          </button>
        }
      />
      <form
        className="flex shrink-0 gap-2.5 border-b border-separator px-4 py-3"
        onSubmit={(e) => {
          e.preventDefault();
          add();
        }}
      >
        <input
          inputMode="decimal"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t.denominationPlaceholder}
          aria-label={t.denominationsTitle}
          className="min-w-0 flex-1 rounded-[10px] bg-bg-secondary px-3 py-2.5 text-[17px] outline-none placeholder:text-label-secondary"
        />
        <button
          type="submit"
          disabled={parsed === null}
          className="rounded-[10px] bg-accent px-[18px] py-2.5 font-semibold text-white transition-colors duration-150 disabled:bg-gray4"
        >
          {t.add}
        </button>
      </form>
      <div className="min-h-0 flex-1 overflow-y-auto">
        <GroupedList header={<span className="text-[13px] uppercase">{t.denominationsTitle}</span>}>
          {list.length === 0 ? (
            <li className="px-4 py-3 text-label-secondary">—</li>
          ) : (
            list.map((d) => (
              <li
                key={d}
                className="relative flex items-center px-4 py-2.5 after:absolute after:inset-x-0 after:start-4 after:bottom-0 after:h-px after:bg-separator last:after:hidden"
              >
                <span className="flex-1 text-[17px] font-medium tabular-nums">{format(d)}</span>
                <button
                  type="button"
                  aria-label={`${t.removeAlertConfirm} ${format(d)}`}
                  onClick={() => setToRemove(d)}
                  className="text-destructive"
                >
                  <CircleMinus size={22} fill="currentColor" stroke="white" />
                </button>
              </li>
            ))
          )}
        </GroupedList>
      </div>
      <ConfirmDialog
        open={toRemove !== null}
        title={t.removeAlertTitle}
        message={toRemove === null ? "" : `'${format(toRemove)}'?`}
        confirmLabel={t.removeAlertConfirm}
        cancelLabel={t.cancel}
        onConfirm={() => toRemove !== null && actions.removeDenomination(code, toRemove)}
        onClose={() => setToRemove(null)}
      />
    </>
  );
}
