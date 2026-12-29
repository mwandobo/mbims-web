import { useEffect, useState } from "react";
import { getRequest } from "@/utils/api-calls.util";
import {Metric} from "@/app/performance-management/components/performance.types";

export function usePerformanceStats<T>(endpoint: string, sortBy: Metric, limit?: number, enabled = true) {
    const [data, setData] = useState<T[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!enabled) return;
        let ignore = false;

        const load = async () => {
            setLoading(true);
            setError(null);
            try {
                const params = new URLSearchParams({ sortBy });
                if (limit) params.set("limit", String(limit));
                const res = await getRequest(`${endpoint}?${params}`);
                if (!ignore) setData(Array.isArray(res?.data) ? res.data : []);
            } catch (err: any) {
                if (!ignore) setError(err?.response?.data?.message ?? "Failed to load performance data");
            } finally {
                if (!ignore) setLoading(false);
            }
        };

        load();
        return () => { ignore = true; };
    }, [endpoint, sortBy, limit, enabled]);

    return { data, loading, error };
}