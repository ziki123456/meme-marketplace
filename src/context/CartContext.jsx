/* eslint-disable react-refresh/only-export-components */
import { createContext, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";

export const CartContext = createContext(null);

export default function CartProvider({ children }) {
    const [items, setItems] = useLocalStorage("cart", []); // [{ meme, count }]

    const addItem = (meme) => {
        setItems((prev) => {
            const found = prev.find((x) => x.meme.id === meme.id);
            if (found) {
                return prev.map((x) =>
                    x.meme.id === meme.id ? { ...x, count: x.count + 1 } : x
                );
            }
            return [...prev, { meme, count: 1 }];
        });
    };

    const decreaseCount = (id) => {
        setItems((prev) => {
            const item = prev.find((x) => x.meme.id === id);
            if (!item) return prev;
            if (item.count <= 1) return prev.filter((x) => x.meme.id !== id);
            return prev.map((x) =>
                x.meme.id === id ? { ...x, count: x.count - 1 } : x
            );
        });
    };

    const removeItem = (id) => {
        setItems((prev) => prev.filter((x) => x.meme.id !== id));
    };

    const clearCart = () => setItems([]);

    const getTotalPrice = () => {
        return items.reduce((sum, x) => sum + x.count * (x.meme.rating * 25), 0);
    };

    const value = useMemo(
        () => ({ items, addItem, decreaseCount, removeItem, clearCart, getTotalPrice }),
        [items, addItem, decreaseCount, removeItem, clearCart, getTotalPrice]
    );



    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
