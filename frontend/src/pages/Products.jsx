import React, { useEffect, useState } from "react";
import API from "../api/api";
import { Link } from "react-router-dom";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products/view-product", { withCredentials: true });
      setProducts(res.data.products || []);
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4">Products</h2>
      {loading ? (
        <p>Loading...</p>
      ) : products.length === 0 ? (
        <p>No products found. <Link to="/create-product" className="text-indigo-600 underline">Create one</Link></p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.map((prod) => (
            <div key={prod._id} className="border p-4 rounded-md shadow-sm">
              <h3 className="font-bold text-lg">{prod.name}</h3>
              <p className="text-gray-600">{prod.description}</p>
              <p className="font-semibold">Price: ${prod.price}</p>
              <p className="text-sm text-gray-500">Category: {prod.category}</p>
              <Link
                to={`/update-product/${prod._id}`}
                className="text-indigo-600 hover:underline mt-2 block"
              >
                Update
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
