import { useState } from "react";
function Sample({ count }) {
  const [a, b] = useState(true);
  return (
    <div className=" p-10 w-96 h-30 text-white bg-blue-800">
      <h2 className="text-black">{count}</h2>
      <br></br>
      {/* Conditional rendering */}
      <h1 className=" italic text-white">{a === false ? "Hello" : "Hey"}</h1>

      {/* Conditional Rendering of class*/}
    </div>
  );
}

export default Sample;
