import useCart from "../hooks/useCart";

export default function Cart() {
    const { items, addItem, decreaseCount, removeItem, clearCart, getTotalPrice } = useCart();

    if (items.length === 0) {
        return (
            <div>
                <h1 className="text-2xl font-semibold">Cart</h1>
                <div className="mt-2 text-zinc-400">Košík je prázdný.</div>
            </div>
        );
    }

    return (
        <div>
            <h1 className="text-2xl font-semibold">Cart</h1>

            <div className="mt-4 space-y-3">
                {items.map(({ meme, count }) => (
                    <div
                        key={meme.id}
                        className="flex items-center gap-3 rounded border border-zinc-800 bg-zinc-900 p-3"
                    >
                        <img
                            src={meme.url}
                            alt={meme.name}
                            className="h-16 w-16 rounded object-cover border border-zinc-800"
                            loading="lazy"
                        />

                        <div className="min-w-0 flex-1">
                            <div className="truncate font-medium">{meme.name}</div>
                            <div className="text-sm text-zinc-400">
                                rating: {meme.rating} | cena/ks: {meme.rating * 25}
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => decreaseCount(meme.id)}
                                className="rounded bg-zinc-800 px-2 py-1 hover:bg-zinc-700"
                            >
                                –
                            </button>
                            <div className="w-8 text-center">{count}</div>
                            <button
                                onClick={() => addItem(meme)}
                                className="rounded bg-zinc-800 px-2 py-1 hover:bg-zinc-700"
                            >
                                +
                            </button>
                        </div>

                        <button
                            onClick={() => removeItem(meme.id)}
                            className="rounded bg-red-500/20 px-3 py-1 text-red-200 hover:bg-red-500/30"
                        >
                            odebrat
                        </button>
                    </div>
                ))}
            </div>

            <div className="mt-4 flex items-center justify-between rounded border border-zinc-800 bg-zinc-900 p-3">
                <div className="text-lg font-semibold">Total: {getTotalPrice()}</div>
                <button
                    onClick={clearCart}
                    className="rounded bg-zinc-100 px-3 py-2 text-zinc-950 hover:bg-white"
                >
                    Clear cart
                </button>
            </div>
        </div>
    );
}
