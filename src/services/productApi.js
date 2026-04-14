export const fetchProducts = async (timeout = 10000) => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);

  try {
    const res = await fetch("https://fakestoreapi.com/products", {
      signal: controller.signal,
    });
    clearTimeout(id);

    if (!res.ok) throw new Error(`Error: ${res.status} ${res.statusText}`);
    return res.json();
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error(
        "The request timed out. Please check your internet connection.",
      );
    }
    throw error;
  }
};
