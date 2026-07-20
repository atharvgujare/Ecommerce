import { useSelector, useDispatch } from "react-redux";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../features/cart/cartSlice";

function Cart() {
  const dispatch = useDispatch();

  const { cartItems, totalPrice, totalQuantity } = useSelector(
    (state) => state.cart
  );

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-6">
        Shopping Cart
      </h1>

      <h2 className="text-xl font-semibold mb-2">
        Total Items: {totalQuantity}
      </h2>

      <h2 className="text-xl font-semibold mb-6">
        Total Price: ${totalPrice.toFixed(2)}
      </h2>

      {cartItems.length === 0 ? (
        <div className="text-center text-gray-500 text-xl mt-20">
          Your cart is empty.
        </div>
      ) : (
        cartItems.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-6 bg-white rounded-xl shadow p-5 mb-5"
          >
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-28 h-28 object-cover rounded-lg"
            />

            <div className="flex-1">
              <h2 className="text-xl font-semibold">
                {item.title}
              </h2>

              <p className="text-gray-500 mb-3">
                ${item.price}
              </p>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => dispatch(decreaseQuantity(item.id))}
                  className="w-8 h-8 rounded bg-red-500 text-white hover:bg-red-600"
                >
                  -
                </button>

                <span className="text-lg font-semibold">
                  {item.quantity}
                </span>

                <button
                  onClick={() => dispatch(increaseQuantity(item.id))}
                  className="w-8 h-8 rounded bg-green-500 text-white hover:bg-green-600"
                >
                  +
                </button>
              </div>
            </div>

            <button
              onClick={() => dispatch(removeFromCart(item.id))}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Cart;