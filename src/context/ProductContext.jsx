import { createContext, useEffect, useState } from "react";
import { fetchProducts } from "../services/productApi";

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  const load = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // FILTERED PRODUCTS (IMPORTANT FOR DASHBOARD)
  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <ProductContext.Provider
      value={{
        products,
        setProducts,
        filteredProducts,
        loading,
        error,
        search,
        setSearch,
        refresh: load,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export default ProductContext;
