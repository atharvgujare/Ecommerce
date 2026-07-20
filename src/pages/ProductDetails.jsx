import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="text-center mt-20 text-2xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-8">

      <div className="grid md:grid-cols-2 gap-12">

        {/* Left */}

        <div>
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full rounded-xl shadow"
          />

          <div className="grid grid-cols-4 gap-3 mt-4">
            {product.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt=""
                className="border rounded-lg cursor-pointer hover:scale-105 transition"
              />
            ))}
          </div>
        </div>

        {/* Right */}

        <div>

          <h1 className="text-4xl font-bold mb-4">
            {product.title}
          </h1>

          <p className="text-gray-500 mb-4">
            {product.description}
          </p>

          <div className="space-y-3 text-lg">

            <p>
              ⭐ Rating :
              <span className="font-semibold">
                {" "}
                {product.rating}
              </span>
            </p>

            <p>
              🏷 Brand :
              <span className="font-semibold">
                {" "}
                {product.brand}
              </span>
            </p>

            <p>
              📂 Category :
              <span className="font-semibold">
                {" "}
                {product.category}
              </span>
            </p>

            <p>
              📦 Stock :
              <span className="font-semibold">
                {" "}
                {product.stock}
              </span>
            </p>

            <p className="text-4xl font-bold text-blue-600 mt-6">
              ${product.price}
            </p>

            <p className="text-red-500">
              {product.discountPercentage.toFixed(0)}% OFF
            </p>

          </div>

          <button
            onClick={() => dispatch(addToCart(product))}
            className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl text-lg"
          >
            Add To Cart
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;