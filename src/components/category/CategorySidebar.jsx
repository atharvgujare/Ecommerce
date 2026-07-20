import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../../features/products/productAPI";
import {
  fetchCategoryProducts,
} from "../../features/categories/categoryAPI";

import {
  setSelectedCategory,
} from "../../features/categories/categorySlice";

import {
  fetchCategories,
} from "../../features/categories/categoryAPI";

function CategorySidebar() {

  const dispatch = useDispatch();

const {
  categories,
  selectedCategory,
  loading,
  error,
} = useSelector((state) => state.categories);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div className="bg-white shadow rounded-xl p-5 sticky top-28">

      <h2 className="text-xl font-bold mb-4">
        Categories
      </h2>

 <ul className="space-y-3">

  {/* All Products */}
  <li
    onClick={() => {
      dispatch(setSelectedCategory(""));
      dispatch(fetchProducts());
    }}
    className={`cursor-pointer px-3 py-2 rounded-lg transition
      ${
        selectedCategory === ""
          ? "bg-blue-600 text-white"
          : "hover:bg-gray-100"
      }`}
  >
    All Products
  </li>

  {/* Categories */}
  {categories.map((category) => (
    <li
      key={category}
      onClick={() => {
        dispatch(setSelectedCategory(category));
        dispatch(fetchCategoryProducts(category));
      }}
      className={`cursor-pointer px-3 py-2 rounded-lg transition
        ${
          selectedCategory === category
            ? "bg-blue-600 text-white"
            : "hover:bg-gray-100"
        }`}
    >
      {category}
    </li>
  ))}

</ul>

    </div>
  );
}

export default CategorySidebar;