import { useState, memo, useCallback, useMemo } from "react";

// Componente sin memo - se renderiza en cada cambio del padre
const Child = ({ counter }) => {
  console.log("Child without memo is rendered");
  return <p>Counter: {counter}</p>;
};

// Componente con memo - solo se renderiza si counter cambia
const ChildWithMemo = memo(({ counter }) => {
  console.log("Child with memo is rendered");
  return <p>Counter: {counter}</p>;
});

// Componente que recibe una función como prop
const ChildWithFunction = memo(({ onIncrement, label }) => {
  console.log(`ChildWithFunction (${label}) is rendered`);
  return (
    <button
      onClick={onIncrement}
      className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600 text-white"
    >
      {label}
    </button>
  );
});

// Parent Component
function CounterWithReactMemo() {
  const [counter, setCounter] = useState(0);
  const [name, setName] = useState("");
  const [numbers, setNumbers] = useState([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);

  // ❌ SIN useCallback: se crea una nueva función en cada render
  // Esto causa que ChildWithFunction se renderice aunque use memo
  const incrementWithoutCallback = () => {
    setCounter((prev) => prev + 1);
  };

  // ✅ CON useCallback: la función mantiene la misma referencia
  // ChildWithFunction NO se renderiza innecesariamente
  const incrementWithCallback = useCallback(() => {
    setCounter((prev) => prev + 1);
  }, []); // Array vacío = la función nunca cambia

  // ❌ SIN useMemo: se calcula en cada render (incluso al escribir en input)
  const sumWithoutMemo = numbers.reduce((acc, num) => acc + num, 0);
  console.log("Calculando suma sin useMemo...");

  // ✅ CON useMemo: solo se recalcula si numbers cambia
  const sumWithMemo = useMemo(() => {
    console.log("Calculando suma con useMemo...");
    return numbers.reduce((acc, num) => acc + num, 0);
  }, [numbers]);

  // Función para agregar números aleatorios al array
  const addRandomNumber = () => {
    setNumbers((prev) => [...prev, Math.floor(Math.random() * 100)]);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto text-black">
      <h1 className="text-3xl font-bold mb-6 text-white">
        Demo: memo, useCallback y useMemo
      </h1>

      {/* Input que causa re-renders */}
      <div className="mb-8 p-4 bg-gray-100 rounded">
        <label className="block mb-2 font-semibold">
          Escribe algo (esto causa re-renders):
        </label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border-2 border-gray-300 p-2 rounded w-full"
          placeholder="Escribe aquí..."
        />
      </div>

      {/* Sección React.memo */}
      <div className="mb-8 p-4 bg-blue-50 rounded">
        <h2 className="text-xl font-bold mb-3">1️⃣ React.memo</h2>
        <p className="mb-3 text-sm text-gray-700">
          Observa la consola: Child sin memo se renderiza al escribir,
          ChildWithMemo NO se renderiza (porque counter no cambia)
        </p>
        <button
          onClick={() => setCounter((prev) => prev + 1)}
          className="bg-green-500 text-white px-4 py-2 rounded mb-3 hover:bg-green-600"
        >
          Increment Counter
        </button>
        <Child counter={counter} />
        <ChildWithMemo counter={counter} />
      </div>

      {/* Sección useCallback */}
      <div className="mb-8 p-4 bg-purple-50 rounded">
        <h2 className="text-xl font-bold mb-3">2️⃣ useCallback</h2>
        <p className="mb-3 text-sm text-gray-700">
          Observa la consola: el botón SIN useCallback se re-renderiza al
          escribir, el botón CON useCallback NO se re-renderiza
        </p>
        <div className="flex gap-3">
          <ChildWithFunction
            onIncrement={incrementWithoutCallback}
            label="Sin useCallback"
          />
          <ChildWithFunction
            onIncrement={incrementWithCallback}
            label="Con useCallback"
          />
        </div>
      </div>

      {/* Sección useMemo */}
      <div className="mb-8 p-4 bg-green-50 rounded">
        <h2 className="text-xl font-bold mb-3">3️⃣ useMemo</h2>
        <p className="mb-3 text-sm text-gray-700">
          Observa la consola: sin useMemo se calcula en cada tecla que escribes,
          con useMemo solo se calcula cuando agregas números
        </p>
        <button
          onClick={addRandomNumber}
          className="bg-orange-500 text-white px-4 py-2 rounded mb-3 hover:bg-orange-600"
        >
          Agregar número aleatorio
        </button>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold mb-2">Array de números:</h3>
            <p className="text-sm">[{numbers.join(", ")}]</p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Suma total:</h3>
            <p className="text-2xl font-bold text-green-600">{sumWithMemo}</p>
          </div>
        </div>
      </div>

      {/* Instrucciones */}
      <div className="mt-8 p-4 bg-yellow-50 rounded border-l-4 border-yellow-400">
        <h3 className="font-bold mb-2">
          🔍 Abre la consola del navegador y prueba:
        </h3>
        <ol className="list-decimal ml-5 space-y-1 text-sm">
          <li>
            Escribe en el input → Child sin memo se renderiza, con memo NO
          </li>
          <li>
            Escribe en el input → botón sin useCallback se renderiza, con
            useCallback NO
          </li>
          <li>
            Escribe en el input → "Calculando suma sin useMemo" aparece cada vez
          </li>
          <li>
            Click en "Agregar número" → "Calculando suma con useMemo" aparece
            solo entonces
          </li>
        </ol>
      </div>
    </div>
  );
}

export default CounterWithReactMemo;
