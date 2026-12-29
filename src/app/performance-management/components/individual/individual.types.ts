export type Metric = "CUSTOMER" | "DEPOSIT" | "LOAN";

export interface IndividualPerformance {
    employeeId: number;
    staffNo: string;
    name: string;
    role: string;
    unit: string;
    customerOnboarding: number;
    deposits: number;
    loans: number;
}