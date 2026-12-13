"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { CurrencyRow, GroupedList, groupedRowClass } from "@/components/CurrencyRow";
import { HeaderBar } from "@/components/HeaderBar";
import { SearchField } from "@/components/SearchField";
import { CURRENCIES } from "@/data/currencies";
import { denominations } from "@/domain/ledger";
import { matchesCurrency, useI18n } from "@/i18n/useI18n";
import { useLedger } from "@/state/ledger-store";

export function DenominationsScreen() {
  const { t, language, currencyName } = useI18n();
  const [ledger] = useLedger();
  const [query, setQuery] = useState("");
  const currencies = CURRENCIES.filter((c) => matchesCurrency(c, query, language));

  return (
    <>
      <HeaderBar title={t.denominationsNav} />
      <div className="shrink-0 px-4 pt-3">
        <SearchField value={query} onChange={setQuery} placeholder={t.searchPrompt} />
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        <GroupedList header={t.denominationsSubtitle}>
          {currencies.map((c) => (
            <li key={c.code}>
              <Link href={`/denominations/${c.code}/`} className={`${groupedRowClass} py-2`}>
                <CurrencyRow
                  currency={c}
                  name={currencyName(c.code)}
                  accessory={
                    <>
                      <span className="rounded-full bg-accent/12 px-[7px] py-[3px] text-xs font-semibold text-accent">
                        {denominations(ledger, c.code).length}
                      </span>
                      <ChevronRight size={16} className="text-label-secondary/60 rtl:rotate-180" />
                    </>
                  }
                />
              </Link>
            </li>
          ))}
        </GroupedList>
      </div>
    </>
  );
}
