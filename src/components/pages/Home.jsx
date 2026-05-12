import { useState } from "react";
import { useNavigate } from "react-router-dom";
import heroShopping from "../../assets/hero-shopping.svg";
import {
  Box,
  Button,
  Drawer,
  Divider,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import StarIcon from "@mui/icons-material/Star";
import InfoIcon from "@mui/icons-material/Info";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import CloseIcon from "@mui/icons-material/Close";

const sideMenuItems = [
  { label: "Home", icon: <HomeIcon />, path: "/" },
  { label: "Products", icon: <ShoppingBagIcon />, path: "/products" },
  { label: "Top Rated", icon: <StarIcon />, path: "/products?sort=rating" },
  { label: "Deals", icon: <LocalOfferIcon />, path: "/products?sort=discount" },
  { label: "Contact Us", icon: <ContactMailIcon />, path: "/contact" },
  { label: "About", icon: <InfoIcon />, path: "/about" },
];

export default function Home() {
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <Box>
      <IconButton
        onClick={() => setDrawerOpen(true)}
        sx={{
          position: "fixed",
          top: 80,
          left: 16,
          zIndex: 1200,
          bgcolor: "#173126",
          color: "white",
          boxShadow: "0 4px 14px rgba(23,49,38,0.35)",
          "&:hover": { bgcolor: "#1f4535" },
        }}
      >
        <MenuIcon />
      </IconButton>

      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 270,
            bgcolor: "#0f2318",
            color: "white",
            pt: 2,
            display: "flex",
            flexDirection: "column",
          },
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", px: 2, pb: 1.5 }}>
          <Typography variant="h6" fontWeight={700} sx={{ color: "white" }}>
            Products App
          </Typography>
          <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: "rgba(255,255,255,0.6)" }}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </Box>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.1)", mb: 1 }} />

        <List sx={{ flexGrow: 1 }}>
          {sideMenuItems.map((item) => (
            <ListItem key={item.label} disablePadding>
              <ListItemButton
                onClick={() => {
                  navigate(item.path);
                  setDrawerOpen(false);
                }}
                sx={{
                  mx: 1,
                  borderRadius: 2,
                  mb: 0.5,
                  "&:hover": { bgcolor: "rgba(255,255,255,0.08)" },
                }}
              >
                <ListItemIcon sx={{ color: "#6fcb90", minWidth: 38 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{ fontSize: "0.9rem", color: "rgba(255,255,255,0.85)" }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        <Box sx={{ p: 2 }}>
          <Divider sx={{ borderColor: "rgba(255,255,255,0.1)", mb: 2 }} />
          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.4)" }}>
            © 2026 Products App
          </Typography>
        </Box>
      </Drawer>

      <Box component="section" sx={{ px: { xs: 2, sm: 3 }, pt: { xs: 2, sm: 3 } }}>
        <Box
          sx={{
            position: "relative",
            maxWidth: "1280px",
            mx: "auto",
            minHeight: "78vh",
            overflow: "hidden",
            borderRadius: { xs: "2rem", md: "2.75rem" },
            boxShadow: "0 30px 80px rgba(34,94,64,0.16)",
            bgcolor: "#eef7f1",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at top left, rgba(255,255,255,0.96), transparent 30%), radial-gradient(circle at bottom right, rgba(111,191,144,0.2), transparent 24%)",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              left: -48,
              top: 64,
              height: 160,
              width: 160,
              borderRadius: "50%",
              bgcolor: "rgba(255,255,255,0.6)",
              filter: "blur(48px)",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              right: 48,
              top: 48,
              height: 128,
              width: 128,
              borderRadius: "50%",
              bgcolor: "rgba(191,231,204,0.6)",
              filter: "blur(48px)",
            }}
          />

          <Grid
            container
            sx={{
              position: "relative",
              zIndex: 1,
              minHeight: "78vh",
              alignItems: "center",
              px: { xs: 3, sm: 5, md: 7 },
              py: { xs: 7, md: 0 },
              gap: { xs: 5, lg: 0 },
            }}
          >
            <Grid item xs={12} lg={5.4}>
              <Box maxWidth={560}>
                <Typography
                  variant="h2"
                  fontWeight={700}
                  sx={{
                    lineHeight: 1.15,
                    color: "#14532d",
                    fontSize: { xs: "2.25rem", md: "3.75rem" },
                    maxWidth: 520,
                  }}
                >
                  Shop smarter with a storefront built for discovery.
                </Typography>
                <Typography
                  variant="body1"
                  sx={{
                    mt: 2.5,
                    color: "rgba(20,83,45,0.7)",
                    lineHeight: 1.75,
                    maxWidth: 480,
                    fontSize: { xs: "1rem", md: "1.125rem" },
                  }}
                >
                  Explore trending products, compare top-rated favorites, and move from
                  browsing to checkout with a smoother shopping experience.
                </Typography>

                <Box sx={{ mt: 4, display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 2 }}>
                  <Button
                    variant="contained"
                    onClick={() => navigate("/products")}
                    sx={{
                      borderRadius: "999px",
                      bgcolor: "#15803d",
                      px: 3.5,
                      py: 1.5,
                      textTransform: "none",
                      fontWeight: 600,
                      fontSize: "1rem",
                      boxShadow: "0 8px 20px rgba(21,128,61,0.3)",
                      "&:hover": { bgcolor: "#166534" },
                    }}
                  >
                    Shop Products
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={() => navigate("/contact")}
                    sx={{
                      borderRadius: "999px",
                      borderColor: "#bbf7d0",
                      color: "#166534",
                      bgcolor: "rgba(255,255,255,0.8)",
                      px: 3.5,
                      py: 1.5,
                      textTransform: "none",
                      fontWeight: 600,
                      fontSize: "1rem",
                      "&:hover": { bgcolor: "white", borderColor: "#86efac" },
                    }}
                  >
                    Contact Us
                  </Button>
                </Box>
              </Box>
            </Grid>

            <Grid
              item
              xs={12}
              lg={6.6}
              sx={{ display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}
            >
              <Box
                sx={{
                  position: "absolute",
                  bottom: 32,
                  left: 40,
                  right: 40,
                  height: 96,
                  borderRadius: "50%",
                  bgcolor: "rgba(187,247,208,0.5)",
                  filter: "blur(48px)",
                }}
              />
              <Box
                component="img"
                src={heroShopping}
                alt="Shopping app illustration for an e-commerce website"
                sx={{
                  position: "relative",
                  zIndex: 1,
                  width: "100%",
                  maxWidth: 580,
                  objectFit: "contain",
                  filter: "drop-shadow(0 25px 35px rgba(34,94,64,0.18))",
                }}
              />
            </Grid>
          </Grid>
        </Box>
      </Box>


    </Box>
  );
}