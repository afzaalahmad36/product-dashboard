import { Input } from "@/components/ui/input";

export default function SearchBar({ search, setSearch }) {
  return (
    <Input
      placeholder="Search products..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="mb-4"
    />
  );
}
