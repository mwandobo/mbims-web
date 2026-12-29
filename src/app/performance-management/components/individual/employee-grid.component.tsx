import { Alert, Card, Col, Empty, Row, Spin, Statistic } from "antd";
import {IndividualPerformance} from "@/app/performance-management/components/individual/individual.types";

const money = (v: number) =>
    new Intl.NumberFormat("en-TZ", { style: "currency", currency: "TZS", maximumFractionDigits: 0 }).format(v ?? 0);

interface Props {
    data: IndividualPerformance[];
    loading: boolean;
    error: string | null;
}

export default function EmployeeGrid({ data, loading, error }: Props) {
    if (error) return <Alert type="error" message={error} showIcon />;

    return (
        <Spin spinning={loading}>
            {!loading && data.length === 0 ? (
                <Empty description="No performance data" />
            ) : (
                <Row gutter={[20, 20]} className="min-h-32">
                    {data.map((e) => (
                        <Col xs={24} sm={12} lg={6} key={e.employeeId}>
                            <Card title={e.name} className="h-full">
                                <p className="mb-3 text-xs text-muted">{e.role || "—"} • {e.unit || "—"}</p>
                                <Statistic title="Customer Onboarding" value={e.customerOnboarding} />
                                <Statistic title="Total Deposits" value={money(e.deposits)} valueStyle={{ fontSize: 18 }} />
                                <Statistic title="Total Loans" value={money(e.loans)} valueStyle={{ fontSize: 18 }} />
                            </Card>
                        </Col>
                    ))}
                </Row>
            )}
        </Spin>
    );
}