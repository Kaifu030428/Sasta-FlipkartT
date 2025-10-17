import React from "react";

const ProductCard = ({ product, onEdit }) => {
  return (
    <div className="border p-4 rounded shadow space-y-2">
      <h2 className="font-bold">{product.name}</h2>
      <p>Price: ₹{product.price}</p>
      <p>{product.description}</p>
      <button
        onClick={() => onEdit(product._id)}
        className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition"
      >
        Edit
      </button>
    </div>
  );
};

export default ProductCard;
