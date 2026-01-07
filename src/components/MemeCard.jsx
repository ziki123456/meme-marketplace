import {
    Card,
    CardMedia,
    CardContent,
    Typography,
    Chip,
    Stack,
    Button,
    Box,
} from "@mui/material";
import AddShoppingCartRoundedIcon from "@mui/icons-material/AddShoppingCartRounded";
import InfoRoundedIcon from "@mui/icons-material/InfoRounded";

export default function MemeCard({ meme, onAdd, onOpenDetail }) {
    return (
        <Card
            variant="outlined"
            sx={{
                maxWidth: 320,
                width: "100%",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                borderRadius: 4,
                overflow: "hidden",
                borderColor: "rgba(255,255,255,0.10)",
                background:
                    "linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))",
            }}
        >

        <CardMedia
                component="img"
                height="180"
                image={meme.url}
                alt={meme.name}
                loading="lazy"
                style={{ objectFit: "cover" }}
            />

            {/* content */}
            <CardContent sx={{ flex: 1 }}>
                <Typography fontWeight={800} noWrap title={meme.name}>
                    {meme.name}
                </Typography>

                <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
                    <Chip
                        size="small"
                        label={meme.category}
                        sx={{
                            borderRadius: 2,
                            bgcolor: "rgba(255,255,255,0.06)",
                            border: "1px solid rgba(255,255,255,0.10)",
                        }}
                    />
                    <Typography variant="body2" color="text.secondary">
                        {"⭐".repeat(meme.rating)}
                    </Typography>
                </Stack>
            </CardContent>

            {/* footer buttons always bottom */}
            <Box sx={{ p: 2, pt: 0 }}>
                <Stack direction="row" spacing={1}>
                    <Button
                        fullWidth
                        variant="contained"
                        onClick={() => onAdd(meme)}
                        startIcon={<AddShoppingCartRoundedIcon />}
                        sx={{ textTransform: "none", borderRadius: 3 }}
                    >
                        Add to cart
                    </Button>

                    <Button
                        fullWidth
                        variant="outlined"
                        onClick={() => onOpenDetail(meme)}
                        startIcon={<InfoRoundedIcon />}
                        sx={{ textTransform: "none", borderRadius: 3 }}
                    >
                        Detail
                    </Button>
                </Stack>
            </Box>
        </Card>
    );
}
