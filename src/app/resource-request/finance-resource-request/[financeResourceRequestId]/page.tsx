import FinanceResourceRequestShowPageComponent
    from "@/app/resource-request/finance-resource-request/components/finance-resource-request-show-page";

export default async function FinanceResourceRequestShowPage({ params }: { params: Promise <{ financeResourceRequestId: string } >}) {
    const { financeResourceRequestId } = await params;

    return <FinanceResourceRequestShowPageComponent financeResourceRequestId={financeResourceRequestId} />;
}