import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../slices/products/productsSlice";
import ProductCard from "../components/ProductCard";

export default function ProductsPage() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((s) => s.products);
  const isAuthenticated = useSelector((s) => s.user.isAuthenticated);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const categories = useMemo(() => {
    const uniqueCategories = items.map((item) => item.category);
    return ["All", ...new Set(uniqueCategories)];
  }, [items]);

  const filteredProducts = useMemo(() => {
    return items.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [items, search, category]);

  if (status === "loading") {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h2 className="mb-4">Products</h2>

      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control"
            placeholder="Search by product name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-4">
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-2">
          <button
            className="btn btn-outline-secondary w-100"
            onClick={() => {
              setSearch("");
              setCategory("All");
            }}
          >
            Clear
          </button>
        </div>
      </div>

      {!isAuthenticated && (
        <div className="alert alert-info mb-4">
          Please login to add products to cart.
        </div>
      )}

      <div className="row">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              isAuthenticated={isAuthenticated}
            />
          ))
        ) : (
          <div className="col-12">
            <div className="alert alert-warning">No products found.</div>
          </div>
        )}
      </div>
    </div>
  );
}