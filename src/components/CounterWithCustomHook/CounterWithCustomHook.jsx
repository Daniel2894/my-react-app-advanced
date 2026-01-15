import useCounter from "../../hooks/useCounter";

export default function CounterWithCustomHook() {
  const { increment, decrement, reset, count } = useCounter(0);

  return (
    <>
      <p>Counter with Custom Hook: {count}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </>
  );
}
