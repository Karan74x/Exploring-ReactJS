const Card = (props) => {
  console.log(props);
  return (
    <div className="mr-7 bg-white text-black inline-block p-6 text-center rounded mb-10">
      <img
        className="ml-8 h-32 w-32 rounded-full mb-4"
        src={props.pfp}
        alt=""
      />
      <h1 className="text-2xl font-semibold mb-4">{props.name}</h1>
      <h3 className="text-blue-500 text-xl">Profile : {props.profile} </h3>
      <h4>Age : {props.age}</h4>
      <h2>City : {props.city} </h2>
      <button className="mt-5 rounded-full bg-emerald-700 text-white px-4 py-2 ">
        Add Friend
      </button>
    </div>
  );
};

export default Card;
