"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpDown, Check, ChevronDown } from "lucide-react";
import {Metric} from "@/app/performance-management/components/individual/individual.types";

const OPTIONS: { value: Metric; label: string }[] = [
    { value: "CUSTOMER", label: "Customers" },
    { value: "DEPOSIT", label: "Deposits" },
    { value: "LOAN", label: "Loans" },
];

export default function SortMenu({ value, onChange }: { value: Metric; onChange: (m: Metric) => void }) {
    const [isOpen, setIsOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const close = (e: MouseEvent) => {
            if (!ref.current?.contains(e.target as Node)) setIsOpen(false);
        };
        document.addEventListener("mousedown", close);
        return () => document.removeEventListener("mousedown", close);
    }, []);

    return (
        <div className="relative" ref={ref}>
            <button
                type="button"
                onClick={() => setIsOpen((p) => !p)}
                aria-haspopup="menu"
                aria-expanded={isOpen}
                className="flex items-center gap-1.5 rounded border border-card-border bg-card-bg px-3 py-2 text-sm text-foreground hover:bg-muted-bg"
            >
                <ArrowUpDown size={14} />
                Sort: {OPTIONS.find((o) => o.value === value)?.label}
                <ChevronDown size={14} className={isOpen ? "rotate-180" : ""} />
            </button>

            {isOpen && (
                <div role="menu" className="absolute right-0 z-20 mt-2 w-44 rounded-xl border border-card-border-light bg-card-bg p-1.5 text-foreground shadow-xl">
                    {OPTIONS.map((o) => (
                        <button
                            key={o.value}
                            type="button"
                            role="menuitem"
                            onClick={() => { onChange(o.value); setIsOpen(false); }}
                            className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-sm hover:bg-muted-bg"
                        >
                            {o.label}
                            {o.value === value && <Check size={14} />}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}