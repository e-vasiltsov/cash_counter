"use client";

import Link from "next/link";
import { useState } from "react";
import { Banknote, Hash, SlidersHorizontal, Sigma, Trash2 } from "lucide-react";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { CurrencyPicker } from "@/components/CurrencyPicker";
import { DenominationRow } from "@/components/DenominationRow";
import { HeaderBar } from "@/components/HeaderBar";
import { denominations, findCurrency, total } from "@/domain/ledger";
import { useI18n } from "@/i18n/useI18n";
import { useLedger } from "@/state/ledger-store";

export function HomeScreen() {
  const { t, format } = useI18n();
  const [ledger, actions] = useLedger();
  const [confirmReset, setConfirmReset] = useState(false);
  const currency = findCurrency(ledger.selectedCurrency)!;

  return (
    <>
      <HeaderBar title={t.home} />
      <div className="min-h-0 flex-1 overflow-y-auto">
        <CurrencyPicker />

        <div role="table" aria-label={t.denominationsTitle}>
          <div role="row" className="grid grid-cols-3 items-center bg-gray6 px-2 py-2.5 text-accent">
            <span role="columnheader" aria-label={t.denominationsTitle} className="flex justify-end pe-[46px]">
              <Banknote size={20} />
            </span>
            <span role="columnheader" aria-label="Count" className="flex justify-center">
              <Hash size={18} />
            </span>
            <span role="columnheader" aria-label={t.total} className="flex ps-[46px]">
              <Sigma size={18} />
            </span>
          </div>
          <div className="h-px bg-separator" />
          {denominations(ledger, currency.code).map((d) => (
            <DenominationRow key={`${currency.code}:${d}`} ledger={ledger} actions={actions} code={currency.code} denomination={d} />
          ))}
        </div>

        <div className="flex gap-3 px-4 py-3">
          <Link
            href={`/denominations/${currency.code}/`}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-accent/10 py-3 text-[15px] font-semibold text-accent"
          >
            <SlidersHorizontal size={16} />
            {t.editDenominations}
          </Link>
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-destructive/10 py-3 text-[15px] font-semibold text-destructive"
          >
            <Trash2 size={16} />
            {t.resetCountsButton}
          </button>
        </div>
      </div>

      <footer className="shrink-0 border-t-2 border-label">
        <div className="flex items-center justify-between gap-3 px-5 py-4 text-xl font-bold">
          <span>{t.total}</span>
          <span className="truncate tabular-nums" dir="ltr">
            {currency.flag} {currency.code}&nbsp;&nbsp;{format(total(ledger, currency.code))}
          </span>
        </div>
      </footer>

      <ConfirmDialog
        open={confirmReset}
        title={t.resetCountsAlertTitle}
        message={`${currency.flag} ${currency.code}`}
        confirmLabel={t.resetCountsAlertConfirm}
        cancelLabel={t.cancel}
        onConfirm={() => actions.resetCounts(currency.code)}
        onClose={() => setConfirmReset(false)}
      />
    </>
  );
}
