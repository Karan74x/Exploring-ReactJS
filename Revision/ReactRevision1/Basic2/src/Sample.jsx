import { useState } from "react";
function Sample({ count }) {
  const [a, b] = useState(true);
  return (
    <div className=" p-10 w-full h-screen text-white bg-blue-800">
      <h2 className="text-black">{count}</h2>
      <br></br>
      {/* Conditional rendering */}
      <h1 className=" italic text-white"></h1>

      {/* Conditional Rendering of class*/}
      <h1 className={`${a === false ? "text-red-700" : "text-black"}`}>
        {a === false ? "Hello" : "Hey"}
      </h1>
      <button className="text-white bg-zinc-500" onClick={() => b(!a)}>
        Change
      </button>
    </div>
  );
}

export default Sample;
