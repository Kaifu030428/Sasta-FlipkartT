import React, { useEffect, useState } from "react";
import axios from "../api/api";
import ProductCard from "../components/ProductCard";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/admin/products", {
        withCredentials: true, // send cookies for auth
      });
      setProducts(data.products);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching products:", error);
      setLoading(false);
    }
  };

  const handleDelete = async (productId) => {
    try {
      await axios.delete(`/admin/delete-product/${productId}`, {
        withCredentials: true,
      });
      setProducts(products.filter((p) => p._id !== productId));
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2>All Products (Admin)</h2>
      <div className="product-grid">
        {products.map((product) => (
          <div key={product._id}>
            <ProductCard product={product} />
            <button onClick={() => handleDelete(product._id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminProducts;
