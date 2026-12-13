"use client";

import { Search, X } from "lucide-react";

export function SearchField({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <label className="flex items-center gap-1.5 rounded-[10px] bg-fill-tertiary px-2 py-[7px] text-label-secondary">
      <Search size={17} className="shrink-0" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-[17px] text-label outline-none placeholder:text-label-secondary [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button type="button" aria-label="Clear" onClick={() => onChange("")} className="shrink-0">
          <X size={16} />
        </button>
      )}
    </label>
  );
}
