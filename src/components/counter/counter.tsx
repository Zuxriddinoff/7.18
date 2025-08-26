"use client";
import { memo, useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((p) => p + 1);
  };

  const handleDicrement = () => {
    setCount((p) => p - 1);
  };
  return (
    <div className="flex justify-center flex-col items-center mt-40">
      <div className="flex justify-center text-4xl font-bold">
        <h2>Counter {count}</h2>
      </div>
      <div className="flex gap-5 mt-5">
        <button
          onClick={() => handleIncrement()}
          className="border px-2 py-1 rounded-md border-[#8C57FF] text-[#8C57FF]"
        >
          Increment
        </button>
        <button
          disabled={count <= 0}
          onClick={() => handleDicrement()}
          className="border px-2 py-1 rounded-md border-[#8C57FF] text-[#8C57FF]"
        >
          Dicrement
        </button>
        <button
          onClick={() => setCount(0)}
          className="border px-2 py-1 rounded-md border-[#8C57FF] text-[#8C57FF]"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default memo(Counter);
