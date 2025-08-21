import { Grid } from "@mui/material";
import ProductCard from "./ProductCard";

function ProductGrid({ products }) {
  return (
    <Grid
      container
      spacing={3}
      sx={{
        mt: 2,
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      }}
    >
      {products.map((product) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
          <ProductCard product={product} />
        </Grid>
      ))}
    </Grid>
  );
}

export default ProductGrid;
