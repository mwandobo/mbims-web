export type Metric = "CUSTOMER" | "DEPOSIT" | "LOAN" | "EXPENSE";

export interface PerformanceStats {
    customerOnboarding: number;
    deposits: number;
    loans: number;
    expenses?: number;
}

export interface UnitStats extends PerformanceStats {
    unitId: number;
    unitCode: string;
    unitName: string;
}

export interface IndividualStats extends PerformanceStats {
    employeeId: number;
    name: string;
    role: string;
    unit: string;
}

export const METRICS: Record<Metric, { label: string; title: string; field: keyof PerformanceStats; money: boolean }> = {
    CUSTOMER: { label: "Customers", title: "Customer Onboarding", field: "customerOnboarding", money: false },
    DEPOSIT: { label: "Deposits", title: "Total Deposits", field: "deposits", money: true },
    LOAN: { label: "Loans", title: "Total Loans", field: "loans", money: true },
    EXPENSE: { label: "Expenses", title: "Expenses", field: "expenses", money: true },
};