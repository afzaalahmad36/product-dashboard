import { useContext } from "react";
import ProductContext from "./ProductContext";

export const useProducts = () => {
  return useContext(ProductContext);
};
