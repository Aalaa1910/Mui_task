import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/cartSlice";
import StarRating from "../StarRating";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Grid,
  InputAdornment,
  OutlinedInput,
  Typography,
  Pagination,
} from "@mui/material";
import FilterListIcon from "@mui/icons-material/FilterList";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

export default function ProductsList() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [minimumRating, setMinimumRating] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const itemsPerPage = 8;

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("https://dummyjson.com/products");
        setProducts(res.data.products);
      } catch {
        setError("Failed to load products.");
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, priceRange.min, priceRange.max, minimumRating]);

  const categories = ["all", ...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesMinPrice = priceRange.min === "" || product.price >= Number(priceRange.min);
    const matchesMaxPrice = priceRange.max === "" || product.price <= Number(priceRange.max);
    const matchesRating = product.rating >= minimumRating;
    return matchesCategory && matchesMinPrice && matchesMaxPrice && matchesRating;
  });

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const clearFilters = () => {
    setSelectedCategory("all");
    setPriceRange({ min: "", max: "" });
    setMinimumRating(0);
  };

  if (error) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: "1280px", mx: "auto", px: 3, py: 4 }}>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        Welcome to our shopping website, start browsing...
      </Typography>

      <Box sx={{ display: "flex", flexDirection: { xs: "column", lg: "row" }, gap: 4 }}>
        <Box
          component="aside"
          sx={{
            width: { lg: 288 },
            flexShrink: 0,
            bgcolor: "white",
            border: "1px solid #f3f4f6",
            borderRadius: 3,
            p: 2.5,
            height: "fit-content",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 2.5 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <FilterListIcon fontSize="small" sx={{ color: "text.secondary" }} />
              <Typography variant="subtitle1" fontWeight={600}>
                Filters
              </Typography>
            </Box>
            <Button
              size="small"
              onClick={clearFilters}
              sx={{ color: "#15803d", textTransform: "none", fontWeight: 500, "&:hover": { bgcolor: "transparent", color: "#166534" } }}
            >
              Reset
            </Button>
          </Box>

          <Box sx={{ mb: 3 }}>
            <Typography variant="caption" fontWeight={600} color="text.secondary" sx={{ display: "block", mb: 1.5, textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Category
            </Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {categories.map((category) => (
                <Chip
                  key={category}
                  label={category}
                  onClick={() => setSelectedCategory(category)}
                  size="small"
                  sx={{
                    textTransform: "capitalize",
                    borderRadius: "999px",
                    fontWeight: 500,
                    cursor: "pointer",
                    bgcolor: selectedCategory === category ? "#15803d" : "transparent",
                    color: selectedCategory === category ? "white" : "text.secondary",
                    border: "1px solid",
                    borderColor: selectedCategory === category ? "#15803d" : "grey.200",
                    "&:hover": {
                      bgcolor: selectedCategory === category ? "#166534" : "transparent",
                      borderColor: "#15803d",
                      color: selectedCategory === category ? "white" : "#15803d",
                    },
                  }}
                />
              ))}
            </Box>
          </Box>

          <Box sx={{ mb: 3 }}>
            <Typography variant="caption" fontWeight={600} color="text.secondary" sx={{ display: "block", mb: 1.5, textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Price
            </Typography>
            <Box sx={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 1.5 }}>
              <OutlinedInput
                type="number"
                inputProps={{ min: 0 }}
                value={priceRange.min}
                onChange={(e) => setPriceRange((curr) => ({ ...curr, min: e.target.value }))}
                placeholder="Min"
                startAdornment={<InputAdornment position="start">$</InputAdornment>}
                sx={{
                  borderRadius: 2,
                  fontSize: "0.875rem",
                  "& .MuiOutlinedInput-notchedOutline": { borderColor: "grey.200" },
                  "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#15803d" },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#15803d" },
                }}
                size="small"
              />
              <OutlinedInput
                type="number"
                inputProps={{ min: 0 }}
                value={priceRange.max}
                onChange={(e) => setPriceRange((curr) => ({ ...curr, max: e.target.value }))}
                placeholder="Max"
                startAdornment={<InputAdornment position="start">$</InputAdornment>}
                sx={{
                  borderRadius: 2,
                  fontSize: "0.875rem",
                  "& .MuiOutlinedInput-notchedOutline": { borderColor: "grey.200" },
                  "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#15803d" },
                  "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#15803d" },
                }}
                size="small"
              />
            </Box>
          </Box>

          <Box>
            <Typography variant="caption" fontWeight={600} color="text.secondary" sx={{ display: "block", mb: 1.5, textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Rating
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              {[0, 3, 4, 4.5].map((rating) => (
                <Box
                  key={rating}
                  onClick={() => setMinimumRating(rating)}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderRadius: 2,
                    border: "1px solid",
                    borderColor: minimumRating === rating ? "#15803d" : "grey.200",
                    bgcolor: minimumRating === rating ? "#15803d" : "transparent",
                    px: 1.5,
                    py: 1,
                    cursor: "pointer",
                    transition: "all 0.2s",
                    "&:hover": {
                      borderColor: "#15803d",
                      color: minimumRating === rating ? "white" : "#15803d",
                    },
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{ color: minimumRating === rating ? "white" : "text.secondary", fontWeight: 500 }}
                  >
                    {rating === 0 ? "All ratings" : `${rating}+ stars`}
                  </Typography>
                  {rating !== 0 && (
                    <Typography
                      variant="body2"
                      sx={{ color: minimumRating === rating ? "white" : "text.secondary" }}
                    >
                      {rating}
                    </Typography>
                  )}
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { sm: "center" },
              justifyContent: "space-between",
              gap: 1,
              mb: 3,
            }}
          >
            <Typography variant="body2" color="text.secondary">
              Showing {paginatedProducts.length} of {filteredProducts.length} products
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Page {currentPage} of {totalPages || 1}
            </Typography>
          </Box>

          {filteredProducts.length === 0 ? (
            <Box
              sx={{
                bgcolor: "white",
                border: "1px dashed",
                borderColor: "grey.200",
                borderRadius: 3,
                p: 6,
                textAlign: "center",
              }}
            >
              <Typography variant="h6" fontWeight={600} color="text.primary" mb={1}>
                No products found
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={3}>
                Try changing the filters to see more results.
              </Typography>
              <Button
                variant="contained"
                onClick={clearFilters}
                sx={{
                  borderRadius: "999px",
                  bgcolor: "#15803d",
                  textTransform: "none",
                  fontWeight: 500,
                  "&:hover": { bgcolor: "#166534" },
                }}
              >
                Clear Filters
              </Button>
            </Box>
          ) : (
            <>
              <Grid container spacing={3}>
                {paginatedProducts.map((product) => (
                  <Grid item key={product.id} xs={12} sm={6} xl={4}>
                    <Card
                      elevation={0}
                      onClick={() => navigate(`/products/${product.id}`)}
                      sx={{
                        borderRadius: 3,
                        border: "1px solid #f3f4f6",
                        overflow: "hidden",
                        cursor: "pointer",
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        transition: "box-shadow 0.2s",
                        "&:hover": { boxShadow: "0 4px 20px rgba(0,0,0,0.08)" },
                      }}
                    >
                      <Box sx={{ position: "relative" }}>
                        <Box
                          sx={{
                            bgcolor: "#f9fafb",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            height: 192,
                          }}
                        >
                          <CardMedia
                            component="img"
                            image={product.thumbnail}
                            alt={product.title}
                            sx={{ height: 160, width: "100%", objectFit: "contain", p: 1 }}
                          />
                        </Box>
                        <Chip
                          label={product.stock > 0 ? "In stock" : "Out of stock"}
                          size="small"
                          sx={{
                            position: "absolute",
                            top: 12,
                            left: 12,
                            bgcolor: product.stock > 0 ? "#16a34a" : "#ef4444",
                            color: "white",
                            fontWeight: 600,
                            fontSize: "0.7rem",
                            borderRadius: "999px",
                          }}
                        />
                      </Box>

                      <CardContent sx={{ p: 2, flexGrow: 1, display: "flex", flexDirection: "column" }}>
                        <Box sx={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", mb: 0.5 }}>
                          <Typography
                            variant="body2"
                            fontWeight={600}
                            color="text.primary"
                            sx={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", lineHeight: 1.4 }}
                          >
                            {product.title}
                          </Typography>
                          <Typography variant="body2" fontWeight={700} color="text.primary" sx={{ ml: 1, whiteSpace: "nowrap" }}>
                            <Typography component="sup" variant="caption">$</Typography>
                            {product.price}
                            <Typography component="sup" variant="caption" fontWeight={400}>.00</Typography>
                          </Typography>
                        </Box>

                        <Typography
                          variant="caption"
                          color="text.disabled"
                          sx={{
                            mb: 1,
                            display: "-webkit-box",
                            WebkitLineClamp: 1,
                            WebkitBoxOrient: "vertical",
                            overflow: "hidden",
                          }}
                        >
                          {product.description}
                        </Typography>

                        <StarRating rating={product.rating} />

                        <Button
                          variant={product.stock > 0 ? "contained" : "outlined"}
                          size="small"
                          startIcon={<ShoppingCartIcon fontSize="small" />}
                          onClick={(e) => {
                            e.stopPropagation();
                            dispatch(addToCart(product));
                          }}
                          sx={{
                            mt: 1.5,
                            borderRadius: "999px",
                            textTransform: "none",
                            fontWeight: 500,
                            fontSize: "0.8rem",
                            ...(product.stock > 0
                              ? {
                                  bgcolor: "#15803d",
                                  "&:hover": { bgcolor: "#166534" },
                                }
                              : {
                                  borderColor: "grey.300",
                                  color: "text.secondary",
                                  "&:hover": { bgcolor: "grey.50" },
                                }),
                          }}
                        >
                          Add to Cart
                        </Button>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>

              <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={(_, page) => setCurrentPage(page)}
                  shape="rounded"
                  sx={{
                    "& .MuiPaginationItem-root": {
                      borderRadius: "999px",
                      color: "text.secondary",
                      border: "1px solid #e5e7eb",
                      "&:hover": { borderColor: "#15803d", color: "#15803d", bgcolor: "transparent" },
                    },
                    "& .MuiPaginationItem-root.Mui-selected": {
                      bgcolor: "#15803d",
                      color: "white",
                      border: "1px solid #15803d",
                      "&:hover": { bgcolor: "#166534" },
                    },
                  }}
                />
              </Box>
            </>
          )}
        </Box>
      </Box>
    </Box>
  );
}