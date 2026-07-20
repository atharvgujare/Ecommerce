import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { addToCart } from "../../features/cart/cartSlice";

function ProductCard({ product }) {
  const dispatch = useDispatch();

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-xl transition overflow-hidden">

      <Link to={`/products/${product.id}`}>

        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-52 object-cover"
        />

        <div className="p-4">

          <h2 className="text-lg font-bold line-clamp-1">
            {product.title}
          </h2>

          <p className="text-gray-500 text-sm">
            {product.brand}
          </p>

          <div className="flex justify-between mt-3">
            <span className="text-yellow-500">
              ⭐ {product.rating}
            </span>

            <span className="text-green-600">
              Stock {product.stock}
            </span>
          </div>

          <div className="flex justify-between mt-4">

            <span className="text-2xl font-bold text-blue-600">
              ${product.price}
            </span>

            <span className="text-red-500">
              -{product.discountPercentage.toFixed(0)}%
            </span>

          </div>

        </div>

      </Link>

      <div className="px-4 pb-4">
        <button
          onClick={() => dispatch(addToCart(product))}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
        >
          Add To Cart
        </button>
      </div>

    </div>
  );
}

export default ProductCard;