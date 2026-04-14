import { useProducts } from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Dashboard() {
  const {
    products,
    setProducts,
    filteredProducts,
    loading,
    error,
    search,
    setSearch,
    refresh,
  } = useProducts();

  const handleDelete = (id) => setProducts(products.filter((p) => p.id !== id));

  const handleSave = (updatedProduct) =>
    setProducts(
      products.map((p) => (p.id === updatedProduct.id ? updatedProduct : p)),
    );

  if (loading) return <p>Loading...</p>;
  if (error)
    return (
      <div className="p-6 text-center">
        <p className="text-red-500 mb-4 font-semibold">Error: {error}</p>
        <Button
          onClick={refresh}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Try Again
        </Button>
      </div>
    );

  return (
    <div className="p-6">
      <h1 className="text-2xl text-gray-800! font-bold mb-4">
        Admin Dashboard
      </h1>

      {/* SEARCH BAR */}
      <Input
        className="border p-2! rounded-xl! h-12 w-full mb-4! bg-gray-200!"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* PRODUCT GRID */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onDelete={handleDelete}
              onSave={handleSave}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg font-medium">
            No products found"{search}"
          </p>
        </div>
      )}
    </div>
  );
}
