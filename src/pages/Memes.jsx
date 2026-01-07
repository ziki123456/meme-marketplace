import { useContext, useEffect, useMemo, useState } from "react";
import { MemesContext } from "../context/MemesContext";
import useCart from "../hooks/useCart";
import MemeCard from "../components/MemeCard";

import {
    Box,
    Grid,
    TextField,
    MenuItem,
    Typography,
    Stack,
    Chip,
    Drawer,
    Divider,
    Button,
} from "@mui/material";
import AddShoppingCartRoundedIcon from "@mui/icons-material/AddShoppingCartRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

export default function Memes() {
    const { memes, categories, loading, error } = useContext(MemesContext);
    const { addItem, items } = useCart();

    const [search, setSearch] = useState("");
    const [debounced, setDebounced] = useState("");
    const [category, setCategory] = useState("All");
    const [sort, setSort] = useState("rating"); // default: rating desc

    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState(null);

    // debounce 300ms
    useEffect(() => {
        const t = setTimeout(() => setDebounced(search), 300);
        return () => clearTimeout(t);
    }, [search]);

    const filtered = useMemo(() => {
        const q = debounced.trim().toLowerCase();

        // 1) filtry (společně)
        const base = memes.filter((m) => {
            const okName = q === "" ? true : m.name.toLowerCase().includes(q);
            const okCat = category === "All" ? true : m.category === category;
            return okName && okCat;
        });

        // 2) třídění
        const sorted = base.slice().sort((a, b) => {
            if (sort === "name") {
                return a.name.localeCompare(b.name);
            }
            if (sort === "rating") {
                return b.rating - a.rating;
            }
            if (sort === "size") {
                const sa = a.width * a.height;
                const sb = b.width * b.height;
                return sb - sa;
            }
            return 0;
        });

        return sorted;
    }, [memes, debounced, category, sort]);

    const openDetail = (meme) => {
        setSelected(meme);
        setOpen(true);
    };

    if (loading) return <div>Loading memes...</div>;
    if (error) return <div>Nepodařilo se načíst memy 😢</div>;

    return (
        <Box>
            <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                alignItems={{ xs: "stretch", sm: "center" }}
                justifyContent="space-between"
            >
                <Box>
                    <Typography variant="h5" fontWeight={800}>
                        Memes
                    </Typography>
                    <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                        <Chip size="small" label={`Výsledků: ${filtered.length}`} />
                        <Chip size="small" label={`Košík: ${items.length}`} />
                    </Stack>
                </Box>

                <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                    <TextField
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Hledat meme..."
                        size="small"
                        sx={{ minWidth: { xs: "100%", sm: 260 } }}
                    />

                    <TextField
                        select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        size="small"
                        sx={{ minWidth: { xs: "100%", sm: 200 } }}
                    >
                        <MenuItem value="All">All</MenuItem>
                        {categories.map((c) => (
                            <MenuItem key={c} value={c}>
                                {c}
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        select
                        value={sort}
                        onChange={(e) => setSort(e.target.value)}
                        size="small"
                        sx={{ minWidth: { xs: "100%", sm: 240 } }}
                    >
                        <MenuItem value="name">Název A–Z</MenuItem>
                        <MenuItem value="rating">Rating (sestupně)</MenuItem>
                        <MenuItem value="size">Velikost (width×height)</MenuItem>
                    </TextField>
                </Stack>
            </Stack>

            <Grid container spacing={2} sx={{ mt: 2 }} justifyContent="center">
                {filtered.map((m) => (
                    <Grid
                        key={m.id}
                        item
                        xs={12}
                        sm={6}
                        md={4}
                        lg={3}
                        sx={{ display: "flex", justifyContent: "center" }}
                    >
                        <MemeCard meme={m} onAdd={addItem} onOpenDetail={openDetail} />
                    </Grid>
                ))}
            </Grid>

            {/* RIGHT DETAIL PANEL - does not move grid */}
            <Drawer
                anchor="right"
                open={open}
                onClose={() => setOpen(false)}
                PaperProps={{
                    sx: {
                        width: { xs: "100%", sm: 420 },
                        bgcolor: "background.paper",
                        borderLeft: "1px solid rgba(255,255,255,0.08)",
                    },
                }}
            >
                <Box sx={{ p: 2 }}>
                    <Stack direction="row" alignItems="center" justifyContent="space-between">
                        <Typography fontWeight={800}>Detail</Typography>
                        <Button
                            onClick={() => setOpen(false)}
                            startIcon={<CloseRoundedIcon />}
                            sx={{ textTransform: "none" }}
                        >
                            Zavřít
                        </Button>
                    </Stack>

                    <Divider sx={{ my: 2, opacity: 0.1 }} />

                    {!selected ? null : (
                        <Box>
                            <img
                                src={selected.url}
                                alt={selected.name}
                                style={{
                                    width: "100%",
                                    borderRadius: 14,
                                    border: "1px solid rgba(255,255,255,0.10)",
                                }}
                                loading="lazy"
                            />

                            <Typography variant="h6" fontWeight={800} sx={{ mt: 2 }}>
                                {selected.name}
                            </Typography>

                            <Stack direction="row" spacing={1} sx={{ mt: 1 }} alignItems="center">
                                <Chip size="small" label={selected.category} />
                                <Typography variant="body2" color="text.secondary">
                                    {"⭐".repeat(selected.rating)}
                                </Typography>
                            </Stack>

                            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                                Rozměry:{" "}
                                <b style={{ color: "white" }}>
                                    {selected.width} × {selected.height}
                                </b>
                                <br />
                                Cena: <b style={{ color: "white" }}>{selected.rating * 25}</b>
                            </Typography>

                            <Button
                                fullWidth
                                variant="contained"
                                sx={{ mt: 2, borderRadius: 3, textTransform: "none" }}
                                startIcon={<AddShoppingCartRoundedIcon />}
                                onClick={() => addItem(selected)}
                            >
                                Add to cart
                            </Button>
                        </Box>
                    )}
                </Box>
            </Drawer>
        </Box>
    );
}
