// export default function Footer() {
//   return (
//     <footer className="bg-[#173126] text-white mt-16">
//       <div className="max-w-7xl mx-auto px-6 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           <div>
//             <h3 className="text-xl font-semibold mb-3">Products App</h3>
//             <p className="text-sm text-white/70 leading-6">
//               Discover top-rated picks, browse with ease, and enjoy a cleaner shopping
//               experience built to help you find what fits fast.
//             </p>
//           </div>

//           <div>
//             <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70 mb-3">
//               Quick Links
//             </h4>
//             <div className="space-y-2 text-sm text-white/80">
//               <p>Home</p>
//               <p>Products</p>
//               <p>Contact</p>
//             </div>
//           </div>

//           <div>
//             <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/70 mb-3">
//               Contact
//             </h4>
//             <p className="text-sm text-white/80">support@productsapp.com</p>
//             <p className="text-sm text-white/80 mt-2">Available every day from 9 AM to 6 PM</p>
//           </div>
//         </div>

//         <div className="mt-10 pt-5 border-t border-white/10 text-sm text-white/60 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
//           <p>© 2026 Products App. All rights reserved.</p>
//           <p>Designed for a smoother product discovery journey.</p>
//         </div>
//       </div>
//     </footer>
//   );
// }
import { Box, Container, Grid, Typography, Divider, Stack } from "@mui/material";
import { Link } from "react-router-dom";

function FooterHeading({ children }) {
  return (
    <Typography
      variant="caption"
      sx={{
        fontWeight: 700,
        letterSpacing: "0.2em",
        textTransform: "uppercase",
        color: "rgba(255,255,255,0.5)",
        mb: 1.5,
        display: "block",
      }}
    >
      {children}
    </Typography>
  );
}

function FooterLink({ to, children }) {
  return (
    <Typography
      component={Link}
      to={to}
      variant="body2"
      sx={{
        color: "rgba(255,255,255,0.75)",
        textDecoration: "none",
        "&:hover": { color: "white" },
        transition: "color 0.2s",
      }}
    >
      {children}
    </Typography>
  );
}

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: "#173126", color: "white", mt: 8 }}>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" fontWeight={600} mb={1.5}>
              Products App
            </Typography>
            <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.75 }}>
              Discover top-rated picks, browse with ease, and enjoy a cleaner shopping
              experience built to help you find what fits fast.
            </Typography>
          </Grid>

          <Grid item xs={12} md={4}>
            <FooterHeading>Quick Links</FooterHeading>
            <Stack spacing={1}>
              <FooterLink to="/">Home</FooterLink>
              <FooterLink to="/products">Products</FooterLink>
              <FooterLink to="/contact">Contact</FooterLink>
            </Stack>
          </Grid>

          <Grid item xs={12} md={4}>
            <FooterHeading>Contact</FooterHeading>
            <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.75)" }}>
              support@productsapp.com
            </Typography>
            <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.75)", mt: 1 }}>
              Available every day from 9 AM to 6 PM
            </Typography>
          </Grid>
        </Grid>

        <Divider sx={{ mt: 5, mb: 2.5, borderColor: "rgba(255,255,255,0.1)" }} />

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            gap: 1,
          }}
        >
          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.55)" }}>
            © 2026 Products App. All rights reserved.
          </Typography>
          <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.55)" }}>
            Designed for a smoother product discovery journey.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}