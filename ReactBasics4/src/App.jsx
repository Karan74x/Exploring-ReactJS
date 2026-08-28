import Header from "./components/Header";
import Navbar from "./components/Navbar";
import TwoWayBinding from "./components/TwoWayBinding";

const App = () => {
  return (
    <div>
      <Header />
      <br />
      <form>
        <input
          className="px-4 py-3 m-5 rounded text-red-600"
          type="text"
          placeholder="Enter your Name"
        />

        <button
          type="submit"
          className="rounded px-4 py-3 text-white font-semibold bg-emerald-600"
        >
          Submit
        </button>
      </form>
      <br />
      <TwoWayBinding />
      <br />
      <Navbar />
    </div>
  );
};

export default App;
