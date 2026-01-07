import { useLocation, useNavigate, Link as RouterLink } from "react-router-dom";
import useCart from "../hooks/useCart";

import { AppBar, Badge, Box, Button, Container, Stack, Toolbar, Typography } from "@mui/material";
import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import ImageRoundedIcon from "@mui/icons-material/ImageRounded";
import ShoppingCartRoundedIcon from "@mui/icons-material/ShoppingCartRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";

export default function Navbar() {
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const { items } = useCart();

    const raw = localStorage.getItem("user");
    const user = raw ? JSON.parse(raw) : null;

    const isDashboard = pathname.startsWith("/dashboard");
    const isMemes = pathname.startsWith("/memes");
    const isCart = pathname.startsWith("/cart");

    const logout = () => {
        localStorage.removeItem("user");
        navigate("/login");
    };

    const navBtnSx = (active) => ({
        textTransform: "none",
        borderRadius: 3,
        px: 2,
        ...(active
            ? { backgroundColor: "rgba(255,255,255,0.12)" }
            : { color: "rgba(255,255,255,0.75)" }),
    });

    return (
        <AppBar
            position="sticky"
            elevation={0}
            sx={{
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                backgroundColor: "rgba(11,11,15,0.80)",
                backdropFilter: "blur(10px)",
                backgroundImage: "none",
            }}
        >
            <Toolbar disableGutters>
                <Container maxWidth="lg" sx={{ py: 1 }}>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2 }}>
                        {/* Left: logo */}
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                            <Box
                                sx={{
                                    width: 36,
                                    height: 36,
                                    borderRadius: 3,
                                    display: "grid",
                                    placeItems: "center",
                                    border: "1px solid rgba(255,255,255,0.12)",
                                    background: "rgba(255,255,255,0.04)",
                                }}
                            >
                                🧠
                            </Box>
                            <Box>
                                <Typography fontWeight={700} lineHeight={1.1}>
                                    Meme Marketplace
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                    Admin panel
                                </Typography>
                            </Box>
                        </Box>

                        {/* Center: nav */}
                        <Stack
                            direction="row"
                            spacing={1}
                            sx={{
                                px: 1,
                                py: 0.5,
                                borderRadius: 4,
                                border: "1px solid rgba(255,255,255,0.10)",
                                background: "rgba(255,255,255,0.03)",
                            }}
                        >
                            <Button
                                component={RouterLink}
                                to="/dashboard"
                                startIcon={<DashboardRoundedIcon />}
                                variant={isDashboard ? "contained" : "text"}
                                sx={navBtnSx(isDashboard)}
                            >
                                Dashboard
                            </Button>

                            <Button
                                component={RouterLink}
                                to="/memes"
                                startIcon={<ImageRoundedIcon />}
                                variant={isMemes ? "contained" : "text"}
                                sx={navBtnSx(isMemes)}
                            >
                                Memes
                            </Button>

                            <Button
                                component={RouterLink}
                                to="/cart"
                                startIcon={
                                    <Badge badgeContent={items.length} color="secondary">
                                        <ShoppingCartRoundedIcon />
                                    </Badge>
                                }
                                variant={isCart ? "contained" : "text"}
                                sx={navBtnSx(isCart)}
                            >
                                Cart
                            </Button>
                        </Stack>

                        {/* Right: user + logout */}
                        <Stack direction="row" spacing={1} alignItems="center">
                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{ display: { xs: "none", md: "block" } }}
                            >
                                {user?.username ?? ""}
                            </Typography>

                            <Button
                                onClick={logout}
                                startIcon={<LogoutRoundedIcon />}
                                variant="outlined"
                                sx={{ textTransform: "none", borderRadius: 3 }}
                            >
                                Logout
                            </Button>
                        </Stack>
                    </Box>
                </Container>
            </Toolbar>
        </AppBar>
    );
}
