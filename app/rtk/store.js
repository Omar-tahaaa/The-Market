"use client";
import { configureStore } from "@reduxjs/toolkit";

import usersReducer from "../slices/userSlice";
import categoriesReducer from "../slices/categories";
import productsReducer from "../slices/products";
import categoryProductsReducer from "../slices/categoryProducts";
import userNameReducer from "../slices/userName";
import { Provider } from "react-redux";

const store = configureStore({
  reducer: {
    users: usersReducer,
    categories: categoriesReducer,
    products: productsReducer,
    categoryProducts: categoryProductsReducer,
    userName: userNameReducer,
  },
});

export default store;

export const ProviderStore = ({ children }) => {
  return <Provider store={store}>{children}</Provider>;
};
