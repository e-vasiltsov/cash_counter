"use client";

import { Inbox } from "lucide-react";
import { useRouter } from "next/navigation";
import { CurrencyRow, GroupedList, groupedRowClass } from "@/components/CurrencyRow";
import { HeaderBar } from "@/components/HeaderBar";
import { countedCurrencies, total } from "@/domain/ledger";
import { useI18n } from "@/i18n/useI18n";
import { useLedger } from "@/state/ledger-store";

export function TotalScreen() {
  const { t, format, currencyName } = useI18n();
  const [ledger, actions] = useLedger();
  const router = useRouter();
  const currencies = countedCurrencies(ledger);

  return (
    <>
      <HeaderBar title={t.sidebarTotal} />
      {currencies.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 text-label-secondary">
          <Inbox size={48} strokeWidth={1.4} />
          <p className="text-[17px]">{t.noTotalYet}</p>
        </div>
      ) : (
        <div className="min-h-0 flex-1 overflow-y-auto">
          <GroupedList>
            {currencies.map((c) => (
              <li key={c.code}>
                <button
                  type="button"
                  onClick={() => {
                    actions.selectCurrency(c.code);
                    router.push("/");
                  }}
                  className={`${groupedRowClass} py-3`}
                >
                  <CurrencyRow
                    currency={c}
                    name={currencyName(c.code)}
                    flagSize={32}
                    accessory={
                      <span className="text-xl font-semibold text-accent tabular-nums" dir="ltr">
                        {format(total(ledger, c.code))}
                      </span>
                    }
                  />
                </button>
              </li>
            ))}
          </GroupedList>
        </div>
      )}
    </>
  );
}
