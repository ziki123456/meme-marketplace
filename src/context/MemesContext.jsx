/* eslint-disable react-refresh/only-export-components */
import { createContext, useMemo } from "react";
import useFetch from "../hooks/useFetch";

export const MemesContext = createContext(null);

const CATEGORIES = ["animals", "celebrities", "gaming", "school", "random"];

function enrichMemes(memes) {
    const hash = (str) => {
        let h = 0;
        for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
        return h;
    };

    return memes.map((m) => {
        const h = hash(m.id);
        const rating = (h % 5) + 1;
        const category = CATEGORIES[h % CATEGORIES.length];
        return { ...m, rating, category };
    });
}

export default function MemesProvider({ children }) {
    const { data, loading, error } = useFetch("https://api.imgflip.com/get_memes");

    const memes = useMemo(() => {
        const list = data?.data?.memes ?? [];
        return enrichMemes(list);
    }, [data]);

    const categories = useMemo(() => {
        return Array.from(new Set(memes.map((m) => m.category)));
    }, [memes]);

    return (
        <MemesContext.Provider value={{ memes, categories, loading, error }}>
            {children}
        </MemesContext.Provider>
    );
}
