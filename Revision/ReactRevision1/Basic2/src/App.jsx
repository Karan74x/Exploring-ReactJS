import { useState } from "react";
import Sample from "./Sample";
function App() {
  var [a, b] = useState(0);
  return (
    <div className="h-screen w-full bg-zinc-600 text-white p-10">
      <h1>{a}</h1>
      <br></br>
      <button onClick={() => b(a + 1)} className="w-40 h-10 bg-green-700 rounded-md m-10">
        increase
      </button>
      <br />
      <Sample count={a} />
    </div>
  );
}

export default App;
