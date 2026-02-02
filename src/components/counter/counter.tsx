import { useAppDispatch, useAppSelector } from "../../store/hook";
import {
  increment,
  decrement,
  incrementByAmount,
} from "../../features/counter/counterSlice";

export default function Counter() {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();
  const btnStyle =
    "m-5 px-6 py-2 rounded-lg font-semibold transition-all active:scale-95 shadow-md hover:shadow-lg text-green-500 bg-[#1a1a1a] pointer border border-transparent hover:border-[#646cff]";

  return (
    <div>
      <h1>Счетчик: {count}</h1>

      <button className={`${btnStyle}`} onClick={() => dispatch(increment())}>
        +1
      </button>

      <button className={`${btnStyle}`} onClick={() => dispatch(decrement())}>
        -1
      </button>

      <button
        className={`${btnStyle} `}
        onClick={() => dispatch(incrementByAmount(5))}
      >
        +5
      </button>
    </div>
  );
}
