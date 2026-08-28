import axios from "axios";
import { useState } from "react";
const Photos = () => {
  const [data, setData] = useState([]);

  const getData = async () => {
    const response = await axios.get(
      "https://picsum.photos/v2/list?page=2&limit=10",
    );

    setData(response.data);
  };
  return (
    <div>
      <div>
        {data.map(function (elem, idx) {
          return (
            <div
              key={data.id}
              className="bg-gray-50 text-black flex items-center justify-between w-full px-7 py-7 rounded mb-3 "
            >
              {console.log(elem)}
              <img className=" h-40" src={elem.download_url} alt="" />
              <h1>{elem.author}</h1>
            </div>
          );
        })}
      </div>

      <button
        className=" ml-10 h-17 w-32 bg-blue-300 rounded active:scale-80"
        onClick={getData}
      >
        Get Data
      </button>
    </div>
  );
};

export default Photos;
