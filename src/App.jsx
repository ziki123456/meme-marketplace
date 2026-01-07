import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Container, Paper, Box } from "@mui/material";

import RequireAuth from "./components/RequireAuth";
import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Memes from "./pages/Memes";
import MemeDetail from "./pages/MemeDetail";
import Cart from "./pages/Cart";
import NotFound from "./pages/NotFound";

import MemesProvider from "./context/MemesContext";
import CartProvider from "./context/CartContext";

function PrivateLayout() {
    return (
        <CartProvider>
            <MemesProvider>
                <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
                    <Navbar />

                    <Container maxWidth="lg" sx={{ py: 4 }}>
                        <Paper
                            elevation={0}
                            sx={{
                                p: { xs: 2, sm: 3 },
                                borderRadius: 4,
                                border: "1px solid rgba(255,255,255,0.10)",
                                background:
                                    "linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))",
                            }}
                        >
                            <Routes>
                                <Route path="/dashboard" element={<Dashboard />} />
                                <Route path="/memes" element={<Memes />} />
                                <Route path="/memes/:id" element={<MemeDetail />} />
                                <Route path="/cart" element={<Cart />} />
                                <Route path="*" element={<NotFound />} />
                            </Routes>
                        </Paper>
                    </Container>
                </Box>
            </MemesProvider>
        </CartProvider>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />

                <Route element={<RequireAuth />}>
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="/*" element={<PrivateLayout />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
