import { Alert, Card, Col, Empty, Row, Spin, Statistic } from "antd";
import {Metric, METRICS, PerformanceStats} from "@/app/performance-management/performance.types";


const money = new Intl.NumberFormat("en-TZ", { style: "currency", currency: "TZS", maximumFractionDigits: 0 });

export interface CardInfo {
    id: number;
    title: string;
    subtitle: string;
}

interface Props<T> {
    data: T[];
    loading: boolean;
    error: string | null;
    metrics: Metric[];
    describe: (item: T) => CardInfo;
}

export default function StatsGrid<T extends PerformanceStats>({ data, loading, error, metrics, describe }: Props<T>) {
    if (error) return <Alert type="error" message={error} showIcon />;

    return (
        <Spin spinning={loading}>
            {!loading && data.length === 0 ? (
                <Empty description="No performance data" />
            ) : (
                <Row gutter={[20, 20]} className="min-h-32">
                    {data.map((item) => {
                        const { id, title, subtitle } = describe(item);
                        return (
                            <Col xs={24} sm={12} lg={6} key={id}>
                                <Card title={title} className="h-full">
                                    <p className="mb-3 text-xs text-muted">{subtitle}</p>
                                    {metrics.map((m) => {
                                        const { title: label, field, money: isMoney } = METRICS[m];
                                        const value = Number(item[field] ?? 0);
                                        return (
                                            <Statistic key={m} title={label}
                                                       value={isMoney ? money.format(value) : value}
                                                       valueStyle={{ fontSize: 18 }} />
                                        );
                                    })}
                                </Card>
                            </Col>
                        );
                    })}
                </Row>
            )}
        </Spin>
    );
}