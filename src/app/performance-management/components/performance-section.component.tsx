"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import StatsGrid, {CardInfo} from "@/app/performance-management/components/stats-grid.component";
import {Metric, PerformanceStats} from "@/app/performance-management/components/performance.types";
import {usePerformanceStats} from "@/app/performance-management/components/use-performance-stats";
import SortMenu from "@/app/performance-management/components/sort-menu.component";
import AppDialog from "@/components/app-dialog.component";



export interface SectionProps<T> {
    endpoint: string;
    noun: string;
    metrics: Metric[];
    describe: (item: T) => CardInfo;
}

export default function PerformanceSection<T extends PerformanceStats>({ endpoint, noun, metrics, describe }: SectionProps<T>) {
    const [sortBy, setSortBy] = useState<Metric>("CUSTOMER");
    const [showAll, setShowAll] = useState(false);

    const top = usePerformanceStats<T>(endpoint, sortBy, 4);
    const all = usePerformanceStats<T>(endpoint, sortBy, undefined, showAll);

    const sortMenu = <SortMenu value={sortBy} options={metrics} onChange={setSortBy} />;

    return (
        <div className="space-y-3">
            <div className="flex justify-end">{sortMenu}</div>
            <StatsGrid {...top} metrics={metrics} describe={describe} />
            <div className="flex justify-end">
                <button type="button" onClick={() => setShowAll(true)} className="flex items-center gap-1.5 text-sm font-medium">
                    View all {noun} <ArrowRight size={14} />
                </button>
            </div>
            <AppDialog open={showAll} title={`All ${noun}`} onClose={() => setShowAll(false)} toolbar={sortMenu}>
                <StatsGrid {...all} metrics={metrics} describe={describe} />
            </AppDialog>
        </div>
    );
}