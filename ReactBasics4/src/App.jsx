import { useState } from "react";

const App = () => {
  const [Count, setCount] = useState(0);
  function Increase() {
    setCount(Count + 1);
  }
  function Decrease() {
    setCount(Count - 1);
  }
  return (
    <div>
      <h3>Count: {Count}</h3>
      <button onClick={Increase}>Increment</button>
      <br />
      <br />
      <br />
      <button onClick={Decrease}>Decrement</button>
    </div>
  );
};

export default App;
