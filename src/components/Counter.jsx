import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [resetKey, setResetKey] = useState(0);

  const increment = () => setCount((value) => value + step);
  const decrement = () => setCount((value) => Math.max(0, value - step));
  const reset = () => {
    setCount(0);
    setResetKey((value) => value + 1);
  };

  const color = count <= 5 ? "red" : count <= 14 ? "black" : "green";

  return (
    <section className="card">
      <h1>Counter App</h1>
      <p className="subtitle">React Counter</p>
      <div key={resetKey} className={`count ${color} ${resetKey ? "reset-animation" : ""}`} aria-live="polite">
        {count}
      </div>
      <div className="buttons">
        <button onClick={decrement} disabled={count === 0}>− Decrement</button>
        <button onClick={increment}>+ Increment</button>
      </div>
      <div className="step-control">
        <label htmlFor="step">Step size</label>
        <select id="step" value={step} onChange={(e) => setStep(Number(e.target.value))}>
          <option value={1}>1</option>
          <option value={5}>5</option>
          <option value={10}>10</option>
        </select>
      </div>
      <button className="reset" onClick={reset}>Reset</button>
    </section>
  );
}

export default Counter;
