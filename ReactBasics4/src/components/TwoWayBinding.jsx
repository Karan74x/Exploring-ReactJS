import { useState } from "react";

function TwoWayBinding() {
  const [username, setUsername] = useState("");

  return (
    <div>
      <form>
        <input
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
          }}
          className="px-4 py-3 m-5 rounded text-red-600"
          type="text"
          placeholder="Enter your name"
        />

        <button
          type="submit"
          className="rounded px-4 py-3 text-white font-semibold bg-emerald-600"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default TwoWayBinding;
