import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
      <p className="text-[17px] text-label-secondary">404</p>
      <Link href="/" className="font-semibold text-accent">
        Cash Ledger Pro
      </Link>
    </div>
  );
}
