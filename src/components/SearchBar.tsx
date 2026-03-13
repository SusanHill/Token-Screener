"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export function SearchBar() {
  const params = useSearchParams();
  const router = useRouter();
  const [value, setValue] = useState(params.get("search") ?? "");

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const next = new URLSearchParams(params.toString());
    if (value) next.set("search", value);
    else next.delete("search");
    router.push(`/explore?${next.toString()}`);
  }

  return (
    <form onSubmit={submit} className="flex gap-2">
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search ticker or inscription"
        className="w-full rounded-2xl border border-line bg-panelAlt px-4 py-3 text-sm text-text outline-none placeholder:text-muted"
      />
      <button type="submit" className="rounded-2xl bg-accent px-4 py-3 text-sm font-medium text-slate-900">
        Search
      </button>
    </form>
  );
}
