import Dashboard from "./pages/Dashboard";
import { ProductProvider } from "./context/ProductContext";

function App() {
  return (
    <ProductProvider>
      <Dashboard />
    </ProductProvider>
  );
}

export default App;
