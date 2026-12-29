"use client";



import PerformanceSection from "@/app/performance-management/components/performance-section.component";
import {IndividualStats} from "@/app/performance-management/components/performance.types";

export default function IndividualPerformance() {
    return (
        <PerformanceSection<IndividualStats>
            endpoint="performances/individual-stats"
            noun="employees"
            metrics={["CUSTOMER", "DEPOSIT", "LOAN"]}
            describe={(e) => ({ id: e.employeeId, title: e.name, subtitle: `${e.role || "—"} • ${e.unit || "—"}` })}
        />
    );
}