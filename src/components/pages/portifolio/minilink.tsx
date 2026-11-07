/* eslint-disable prettier/prettier */
"use client";
import React from "react";

type Props = { active: boolean; onClick: () => void; title: string };
export default function Minilink({ active, onClick, title }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`flex min-h-9 shrink-0 cursor-pointer snap-start items-center gap-1.5 whitespace-nowrap rounded-lg transition-colors hover:bg-white ${active ? "border border-black/10 bg-white shadow-sm" : "border border-transparent bg-transparent"}`}
      style={{ padding: "6px 11px" }}
    >
      <div className="hidden size-[1.5rem] rounded-[6px] bg-blue-500 sm:block" />
      <div className="text-sm text-black">{title}</div>
    </button>
  );
}
