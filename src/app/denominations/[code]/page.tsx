import { notFound } from "next/navigation";
import { CURRENCIES } from "@/data/currencies";
import { findCurrency } from "@/domain/ledger";
import { EditDenominationsScreen } from "@/screens/EditDenominationsScreen";

export const dynamicParams = false;

export function generateStaticParams() {
  return CURRENCIES.map((c) => ({ code: c.code }));
}

export default async function EditDenominationsPage({ params }: PageProps<"/denominations/[code]">) {
  const { code } = await params;
  if (!findCurrency(code)) notFound();
  return <EditDenominationsScreen code={code} />;
}
