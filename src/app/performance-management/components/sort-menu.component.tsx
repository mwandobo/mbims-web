"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpDown, Check } from "lucide-react";
import {Metric, METRICS} from "@/app/performance-management/components/performance.types";

interface Props {
    value: Metric;
    options: Metric[];
    onChange: (m: Metric) => void;
}

export default function SortMenu({ value, options, onChange }: Props) {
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
            <button type="button" onClick={() => setIsOpen((p) => !p)}
                    className="flex items-center gap-1.5 rounded border border-card-border bg-card-bg px-3 py-2 text-sm text-foreground hover:bg-muted-bg">
                <ArrowUpDown size={14} /> Sort: {METRICS[value].label}
            </button>
            {isOpen && (
                <div className="absolute right-0 z-20 mt-2 w-44 rounded-xl border border-card-border-light bg-card-bg p-1.5 text-foreground shadow-xl">
                    {options.map((m) => (
                        <button key={m} type="button" onClick={() => { onChange(m); setIsOpen(false); }}
                                className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-sm hover:bg-muted-bg">
                            {METRICS[m].label}
                            {m === value && <Check size={14} />}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}