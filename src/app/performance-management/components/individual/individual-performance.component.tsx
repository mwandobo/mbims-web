"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

import { useIndividualStats } from "./useIndividualStats";
import AppDialog from "@/components/app-dialog.component";
import EmployeeGrid from "@/app/performance-management/components/individual/employee-grid.component";
import SortMenu from "@/app/performance-management/components/individual/sort-menu.component";
import {Metric} from "@/app/performance-management/components/individual/individual.types";

export default function IndividualPerformanceComponent() {
    const [sortBy, setSortBy] = useState<Metric>("CUSTOMER");
    const [showAll, setShowAll] = useState(false);

    const top = useIndividualStats(sortBy, 4);
    const all = useIndividualStats(sortBy, undefined, showAll); // fetches only when open

    const sortMenu = <SortMenu value={sortBy} onChange={setSortBy} />;

    return (
        <div className="space-y-3">
            <div className="flex justify-end">{sortMenu}</div>
            <EmployeeGrid {...top} />

            <div className="flex justify-end">
                <button type="button" onClick={() => setShowAll(true)} className="flex items-center gap-1.5 text-sm font-medium">
                    View all employees <ArrowRight size={14} />
                </button>
            </div>

            <AppDialog open={showAll} title="All employees" onClose={() => setShowAll(false)} toolbar={sortMenu}>
                <EmployeeGrid {...all} />
            </AppDialog>
        </div>
    );
}