"use client";



import PerformanceSection from "@/app/performance-management/components/performance-section.component";
import {UnitStats} from "@/app/performance-management/components/performance.types";

export default function UnitPerformance() {
    return (
        <PerformanceSection<UnitStats>
            endpoint="performances/unit-stats"
            noun="units"
            metrics={["CUSTOMER", "DEPOSIT", "LOAN", "EXPENSE"]}
            describe={(u) => ({ id: u.unitId, title: u.unitName, subtitle: `Code: ${u.unitCode}` })}
        />
    );
}