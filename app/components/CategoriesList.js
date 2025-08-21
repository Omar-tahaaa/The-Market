"use client";
import { Box, Chip } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategoryList } from "../slices/categories";
import { useEffect, useState } from "react";
import { fetchCategoryProducts } from "../slices/categoryProducts";

function CategoriesList() {
  const { categoryList, categoryListStatus } = useSelector(
    (state) => state.categories
  );
  const [selectedCategory, setSelectedCategory] = useState("All categories");

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchCategoryList());
  }, [dispatch]);

  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat);
    dispatch(fetchCategoryProducts(cat));
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column-reverse", md: "row" },
        width: "100%",
        justifyContent: "space-between",
        alignItems: { xs: "start", md: "center" },
        gap: 4,
        overflow: "auto",
        my: 4,
      }}
    >
      <Box
        sx={{
          display: "inline-flex",
          flexDirection: "row",
          gap: 3,
          overflow: "auto",
        }}
      >
        {categoryListStatus === "LOADING" && (
          <h3 style={{ color: "white", fontSize: "small" }}>
            loading catogries...
          </h3>
        )}

        {categoryListStatus === "SUCCESSED" && categoryList.length > 0 && (
          <>
            <Chip
              size="medium"
              label="All categories"
              onClick={() => handleCategoryClick("All categories")}
              sx={{
                backgroundColor:
                  selectedCategory === "All categories" ? "#f59e0b" : "#f3f4f6",
                color:
                  selectedCategory === "All categories" ? "#fff" : "#111827",
                "&:hover": {
                  backgroundColor:
                    selectedCategory === "All categories"
                      ? "#fbbf24"
                      : "#e5e7eb",
                },
              }}
            />
            {categoryList.slice(0, 9).map((cat) => (
              <Chip
                key={cat}
                size="medium"
                label={cat.charAt(0).toUpperCase() + cat.slice(1)}
                onClick={() => handleCategoryClick(cat)}
                sx={{
                  borderRadius: "50px",
                  backgroundColor:
                    selectedCategory === cat ? "#f59e0b" : "#f3f4f6",
                  color: selectedCategory === cat ? "#fff" : "#111827",
                  "&:hover": {
                    backgroundColor:
                      selectedCategory === cat ? "#fbbf24" : "#e5e7eb",
                  },
                }}
              />
            ))}
          </>
        )}
        {categoryListStatus === "FAILED" && <h3>failed to load catogries</h3>}
      </Box>
    </Box>
  );
}

export default CategoriesList;
