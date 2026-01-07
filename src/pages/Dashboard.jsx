import { useContext, useMemo } from "react";
import { Link } from "react-router-dom";
import { MemesContext } from "../context/MemesContext";
import useCart from "../hooks/useCart";

function Card({ title, value, sub }) {
    return (
        <div className="rounded border border-zinc-800 bg-zinc-900 p-4">
            <div className="text-sm text-zinc-400">{title}</div>
            <div className="mt-1 text-2xl font-semibold">{value}</div>
            {sub ? <div className="mt-2 text-sm text-zinc-400">{sub}</div> : null}
        </div>
    );
}

export default function Dashboard() {
    const { memes, categories, loading, error } = useContext(MemesContext);
    const { items } = useCart();

    const topMeme = useMemo(() => {
        if (!memes?.length) return null;
        // nejvyšší rating, když víc stejných tak první
        return memes.reduce((best, m) => (m.rating > best.rating ? m : best), memes[0]);
    }, [memes]);

    if (loading) return <div>Loading dashboard...</div>;
    if (error) return <div>Nepodařilo se načíst memy 😢</div>;

    return (
        <div>
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Dashboard</h1>
                <Link
                    to="/memes"
                    className="rounded bg-zinc-100 px-3 py-2 text-sm text-zinc-950 hover:bg-white"
                >
                    Přejít na memy
                </Link>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Card title="Počet memů" value={memes.length} />
                <Card title="Počet kategorií" value={categories.length} />
                <Card title="Položek v košíku" value={items.length} />
                <Card
                    title="Nejoblíbenější meme"
                    value={topMeme ? "⭐".repeat(topMeme.rating) : "-"}
                    sub={topMeme ? topMeme.name : ""}
                />
            </div>

            {topMeme ? (
                <div className="mt-6 rounded border border-zinc-800 bg-zinc-900 p-4">
                    <div className="text-sm text-zinc-400">Top meme preview</div>
                    <div className="mt-2 grid grid-cols-1 gap-4 md:grid-cols-2">
                        <img
                            src={topMeme.url}
                            alt={topMeme.name}
                            className="w-full rounded border border-zinc-800 object-cover"
                            loading="lazy"
                        />
                        <div>
                            <div className="text-lg font-semibold">{topMeme.name}</div>
                            <div className="mt-2 text-sm text-zinc-400">
                                Kategorie: {topMeme.category}
                                <br />
                                Rozměry: {topMeme.width} × {topMeme.height}
                            </div>
                            <Link
                                to={`/memes/${topMeme.id}`}
                                className="mt-4 inline-block rounded bg-zinc-800 px-3 py-2 text-sm hover:bg-zinc-700"
                            >
                                Otevřít detail
                            </Link>
                        </div>
                    </div>
                </div>
            ) : null}
        </div>
    );
}
