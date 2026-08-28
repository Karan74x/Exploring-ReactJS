//Link is used to navigate between React routes without reloading the entire webpage.
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <div className="py-7 px-10 bg-emerald-600 text-white flex items-center mb-6">
      <h2 className="text-2xl">
        Instagram{" "}
        <input
          placeholder="Testing Routes"
          type="text"
          className="text-black bg-white border-2 ml-5 mr-10"
        />
      </h2>
      <div className="flex gap-10 text-lg underline">

        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/home">Home</Link>
      </div>
    </div>
  );
};

export default Header;
