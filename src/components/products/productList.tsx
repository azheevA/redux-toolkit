import { useEffect } from "react";
import { fetchProducts } from "../../features/products/productSlice";
import { useAppDispatch, useAppSelector } from "../../store/hook";
import { addToCart } from "../../features/cart/cartSlice";

export const ProductList = () => {
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((state) => state.products);
  const cardStyle =
    "flex items-center justify-between p-4 mb-3 rounded-xl bg-[#1a1a1a] border border-transparent hover:border-[#646cff] transition-all shadow-lg";
  const statusStyle = "text-center py-10 text-lg font-medium text-[#646cff]";
  const btnStyle =
    "ml-4 px-4 py-2 bg-[#646cff] hover:bg-[#747bff] text-white rounded-lg font-semibold transition-colors active:scale-95";

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [dispatch, status]);

  if (status === "loading")
    return <div className={statusStyle}>Loading products...</div>;
  if (status === "failed")
    return (
      <div className={`${statusStyle} text-red-500`}>
        Error loading products
      </div>
    );

  return (
    <div className="max-w-2xl mx-auto p-8 bg-[#242424] min-h-screen text-white/90">
      <h2 className="text-4xl font-black mb-8 text-center tracking-tight">
        Product <span className="text-[#646cff]">Store</span>
      </h2>

      <div className="flex flex-col">
        {items.map((product) => (
          <div key={product.id} className={cardStyle}>
            <div className="flex items-center overflow-hidden">
              <div className="w-12 h-12 bg-white rounded-lg p-1 flex items-center justify-center shrink-0 mr-4">
                <img
                  src={product.image}
                  alt={product.title}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="text-lg font-bold text-white truncate max-w-xs">
                {product.title}
              </div>
            </div>
            <div className="flex items-center">
              <span className="text-[#646cff] font-mono text-xl font-bold">
                ${product.price}
              </span>
              <button
                className={btnStyle}
                onClick={() => dispatch(addToCart(product))}
              >
                Buy
              </button>
            </div>
          </div>
        ))}
      </div>

      {items.length === 0 && (
        <div className="text-gray-500 text-center mt-10">No products found</div>
      )}
    </div>
  );
};
