import { useEffect, useState } from "react";
import { getRequest } from "@/utils/api-calls.util";
import {IndividualPerformance, Metric} from "@/app/performance-management/components/individual/individual.types";

export function useIndividualStats(sortBy: Metric, limit?: number, enabled = true) {
    const [data, setData] = useState<IndividualPerformance[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!enabled) return;
        let ignore = false; // stops an older, slower response overwriting a newer one

        const load = async () => {
            setLoading(true);
            setError(null);
            try {
                const params = new URLSearchParams({ sortBy });
                if (limit) params.set("limit", String(limit));

                const res = await getRequest(`performances/individual-stats?${params}`);
                if (!ignore) setData(Array.isArray(res?.data) ? res.data : []);
            } catch (err: any) {
                if (!ignore) setError(err?.response?.data?.message ?? "Failed to load performance data");
            } finally {
                if (!ignore) setLoading(false);
            }
        };

        load();
        return () => { ignore = true; };
    }, [sortBy, limit, enabled]);

    return { data, loading, error };
}