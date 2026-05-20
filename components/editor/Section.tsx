"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

type Props = {
  title: string;
  description?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
};

export function Section({ title, description, defaultOpen = true, children }: Props) {
  return (
    <details
      open={defaultOpen}
      className="group rounded-lg border border-zinc-200 bg-white open:shadow-sm"
    >
      <summary
        className={cn(
          "flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4",
          "[&::-webkit-details-marker]:hidden",
        )}
      >
        <div>
          <h2 className="text-base font-semibold text-zinc-950">{title}</h2>
          {description ? (
            <p className="mt-0.5 text-xs text-zinc-500">{description}</p>
          ) : null}
        </div>
        <ChevronDown
          className="size-4 text-zinc-500 transition group-open:rotate-180"
          aria-hidden
        />
      </summary>
      <div className="border-t border-zinc-100 px-5 py-5">{children}</div>
    </details>
  );
}
