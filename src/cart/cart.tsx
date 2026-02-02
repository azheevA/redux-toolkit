import { removeFromCart } from "../features/cart/cartSlice";
import { useAppDispatch, useAppSelector } from "../store/hook";

export const Cart = () => {
  const { items, totalPrice } = useAppSelector((state) => state.cart);
  const dispatch = useAppDispatch();

  const containerStyle =
    "bg-[#1a1a1a] mb-10 p-6 rounded-2xl border border-transparent hover:border-[#646cff] transition-all shadow-xl text-white w-full max-w-3xl mx-auto";
  const itemStyle =
    "flex items-center justify-between py-3 border-b border-[#333] last:border-0";
  const btnStyle =
    "px-3 py-1.5 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white border border-red-500/50 rounded-lg text-xs font-semibold transition-all active:scale-95";
  return (
    <div className={containerStyle}>
      <h2 className="text-2xl font-black mb-6 flex items-center gap-2">
        Cart{" "}
        <span className="text-[#646cff] text-sm font-medium">
          ({items.length})
        </span>
      </h2>

      {items.length === 0 ? (
        <p className="text-gray-500 text-center py-4">Корзина пуста. Увы!!!</p>
      ) : (
        <>
          <div className="flex flex-col">
            {items.map((item) => (
              <div key={item.id} className={itemStyle}>
                <div className="text-sm font-medium text-white/80 truncate max-w-xs">
                  {item.title}{" "}
                  <span className="text-[#646cff] ml-1">x{item.quantity}</span>
                </div>

                <div className="flex items-center">
                  <span className="text-[#646cff] font-bold ml-auto px-4">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className={btnStyle}
                  >
                    Удалить
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center mt-6 pt-4 border-t border-[#333] text-lg font-bold">
            <span>Итого:</span>
            <span className="text-[#646cff]">${totalPrice.toFixed(2)}</span>
          </div>
        </>
      )}
    </div>
  );
};
