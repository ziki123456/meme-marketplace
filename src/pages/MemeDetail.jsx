import { useContext, useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { MemesContext } from "../context/MemesContext";
import useCart from "../hooks/useCart";
import MemeCard from "../components/MemeCard";

export default function MemeDetail() {
    const { id } = useParams();
    const { memes, loading, error } = useContext(MemesContext);
    const { addItem } = useCart();

    const meme = useMemo(() => memes.find((m) => m.id === id), [memes, id]);

    const related = useMemo(() => {
        if (!meme) return [];
        return memes
            .filter((m) => m.category === meme.category && m.id !== meme.id)
            .slice(0, 3);
    }, [memes, meme]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Nepodařilo se načíst memy 😢</div>;
    if (!meme) return <div>Meme nenalezeno.</div>;

    return (
        <div>
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Meme Detail</h1>
                <Link className="text-sm text-zinc-300 hover:underline" to="/memes">
                    Zpět na seznam
                </Link>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="rounded border border-zinc-800 bg-zinc-900 overflow-hidden">
                    <img src={meme.url} alt={meme.name} className="w-full object-cover" />
                </div>

                <div className="rounded border border-zinc-800 bg-zinc-900 p-4">
                    <div className="text-xl font-semibold">{meme.name}</div>

                    <div className="mt-2 text-sm text-zinc-400 space-y-1">
                        <div>
                            Kategorie:{" "}
                            <span className="text-zinc-200 rounded bg-zinc-800 px-2 py-0.5">
                {meme.category}
              </span>
                        </div>
                        <div>Rating: {"⭐".repeat(meme.rating)}</div>
                        <div>
                            Rozměry: {meme.width} × {meme.height}
                        </div>
                        <div>Cena: {meme.rating * 25}</div>
                    </div>

                    <button
                        onClick={() => addItem(meme)}
                        className="mt-4 w-full rounded bg-zinc-100 px-3 py-2 text-zinc-950 hover:bg-white"
                    >
                        Přidat do košíku
                    </button>
                </div>
            </div>

            <h2 className="mt-8 text-xl font-semibold">Related memes</h2>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((m) => (
                    <MemeCard key={m.id} meme={m} onAdd={addItem} />
                ))}
            </div>
        </div>
    );
}
