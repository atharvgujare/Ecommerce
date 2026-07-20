import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import CategorySidebar from "../components/category/CategorySidebar";
import { fetchProducts } from "../features/products/productAPI";
import ProductCard from "../components/product/ProductCard";

function Home() {
  const dispatch = useDispatch();

  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  const { searchTerm } = useSelector(
  (state) => state.search
);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) {
    return <h1>Loading...</h1>;
  }

  if (error) {
    return <h1>{error}</h1>;
  }

  const filteredProducts = products.filter((product) =>
  product.title.toLowerCase().includes(searchTerm.toLowerCase())
);
  return (
    <div className="max-w-7xl mx-auto p-6">

      <h1 className="text-4xl font-bold mb-6">
        ShopKart
      </h1>

      <div className="grid grid-cols-12 gap-6">

        <div className="col-span-3">
          <CategorySidebar />
        </div>

        <div className="col-span-9">

          <h2 className="text-lg mb-4">
            Total Products : {filteredProducts.length}
          </h2>

        

<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {filteredProducts.map((product) => (
    <ProductCard
      key={product.id}
      product={product}
    />
  ))}
</div>



        </div>

      </div>

    </div>
  );
}

export default Home;