// import { useState, useContext } from "react";
// import { Link } from "react-router-dom";
// import { useSelector } from "react-redux";
// import { LanguageContext } from "../context/LanguageContext";

// export default function Navbar() {
//   const [dropdownOpen, setDropdownOpen] = useState(false);
//   const cartCount = useSelector((state) =>
//     state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
//   );
//   const { language, setLanguage } = useContext(LanguageContext);

//   const handleLanguageChange = (lang) => {
//     setLanguage(lang);
//     setDropdownOpen(false);
//   };

//   return (
//     <nav className="flex items-center justify-between px-8 py-4 bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
//       <Link to="/" className="text-green-700 font-bold text-lg tracking-tight">
//         Products App
//       </Link>
//       <div className="flex items-center gap-6">
//         <Link to="/" className="text-sm text-gray-600 hover:text-green-700 transition-colors">
//           Home
//         </Link>
//         <Link to="/products" className="text-sm text-gray-600 hover:text-green-700 transition-colors">
//           Products
//         </Link>
//         <Link
//           to="/cart"
//           className="relative flex items-center gap-2 text-sm text-gray-600 hover:text-green-700 transition-colors"
//         >
//           <span>Cart</span>
//           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-9H5.4M7 13L5.4 5M7 13l-1.5 6h13" />
//           </svg>
//           {cartCount > 0 && (
//             <span className="absolute -top-2 -right-2 bg-gray-800 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
//               {cartCount}
//             </span>
//           )}
//         </Link>
//         <Link to="/register" className="text-sm text-gray-600 hover:text-green-700 transition-colors">
//           Register
//         </Link>
//         <Link to="/login" className="text-sm text-gray-600 hover:text-green-700 transition-colors">
//           Login
//         </Link>

//         <Link to="/contact" className="text-sm text-gray-600 hover:text-green-700 transition-colors">
//           Contact us
//         </Link>

//         <div className="relative">
//           <button
//             onClick={() => setDropdownOpen((prev) => !prev)}
//             className="flex items-center gap-1 text-sm text-gray-600 border border-gray-200 rounded-full px-3 py-1.5 hover:border-green-600 hover:text-green-700 transition-colors"
//           >
//             {language.toUpperCase()}
//             <svg className={`w-3 h-3 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//             </svg>
//           </button>

//           {dropdownOpen && (
//             <div className="absolute top-9 right-0 bg-white border border-gray-100 rounded-xl shadow-lg overflow-hidden w-20 z-50">
//               {["en", "ar"].map((lang) => (
//                 <button
//                   key={lang}
//                   onClick={() => handleLanguageChange(lang)}
//                   className={`w-full text-left px-4 py-2 text-sm transition-colors hover:bg-gray-50 ${
//                     language === lang ? "text-green-700 font-semibold bg-green-50" : "text-gray-600"
//                   }`}
//                 >
//                   {lang.toUpperCase()}
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }
import { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { LanguageContext } from "../context/LanguageContext";
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  Badge,
  Menu,
  MenuItem,
  Button,
  Typography,
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const [anchorEl, setAnchorEl] = useState(null);
  const dropdownOpen = Boolean(anchorEl);
  const navigate = useNavigate();

  const cartCount = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const { language, setLanguage } = useContext(LanguageContext);

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    setAnchorEl(null);
  };

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Products", path: "/products" },
    { label: "Register", path: "/register" },
    { label: "Login", path: "/login" },
    { label: "Contact us", path: "/contact" },
  ];

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "white",
        borderBottom: "1px solid",
        borderColor: "grey.100",
        color: "text.primary",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", px: { xs: 2, sm: 4 } }}>
        <Typography
          component={Link}
          to="/"
          variant="h6"
          sx={{
            color: "green",
            fontWeight: "bold",
            textDecoration: "none",
            letterSpacing: "-0.5px",
          }}
        >
          Products App
        </Typography>

        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          {navLinks.map((link) => (
            <Button
              key={link.path}
              component={Link}
              to={link.path}
              size="small"
              sx={{
                color: "grey.600",
                textTransform: "none",
                fontSize: "0.875rem",
                "&:hover": { color: "green", bgcolor: "transparent" },
              }}
            >
              {link.label}
            </Button>
          ))}

          <IconButton
            component={Link}
            to="/cart"
            size="small"
            sx={{ color: "grey.600", "&:hover": { color: "green" } }}
          >
            <Badge badgeContent={cartCount} color="default" sx={{ "& .MuiBadge-badge": { bgcolor: "#1f2937", color: "white", fontSize: "0.65rem" } }}>
              <ShoppingCartIcon fontSize="small" />
            </Badge>
          </IconButton>

          <Button
            size="small"
            onClick={(e) => setAnchorEl(e.currentTarget)}
            endIcon={
              <KeyboardArrowDownIcon
                sx={{
                  fontSize: "0.875rem",
                  transition: "transform 0.2s",
                  transform: dropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
                }}
              />
            }
            sx={{
              color: "grey.600",
              textTransform: "none",
              fontSize: "0.875rem",
              border: "1px solid",
              borderColor: "grey.200",
              borderRadius: "999px",
              px: 1.5,
              py: 0.5,
              "&:hover": { borderColor: "green", color: "green" },
            }}
          >
            {language.toUpperCase()}
          </Button>

          <Menu
            anchorEl={anchorEl}
            open={dropdownOpen}
            onClose={() => setAnchorEl(null)}
            PaperProps={{
              elevation: 3,
              sx: { borderRadius: 2, mt: 1, minWidth: 80 },
            }}
          >
            {["en", "ar"].map((lang) => (
              <MenuItem
                key={lang}
                onClick={() => handleLanguageChange(lang)}
                selected={language === lang}
                sx={{
                  fontSize: "0.875rem",
                  "&.Mui-selected": { color: "green", bgcolor: "#f0fdf4", fontWeight: 600 },
                }}
              >
                {lang.toUpperCase()}
              </MenuItem>
            ))}
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}