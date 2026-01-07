import { useEffect, useState } from "react";

export default function useFetch(url) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let alive = true;

        async function run() {
            try {
                setLoading(true);
                setError(null);

                const res = await fetch(url);
                if (!res.ok) throw new Error("HTTP " + res.status);

                const json = await res.json();
                if (!alive) return;

                setData(json);
            } catch (e) {
                if (!alive) return;
                setError(e);
            } finally {
                if (!alive) return;
                setLoading(false);
            }
        }

        run();
        return () => {
            alive = false;
        };
    }, [url]);

    return { data, loading, error };
}
