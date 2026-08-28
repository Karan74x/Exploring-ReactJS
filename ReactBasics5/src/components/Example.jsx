import Ex2 from "./Example2";
const Example = (props) => {
  return (
    //this are called fragments <> </>
    <>
      <div className="bg-white text-black inline-block p-6 text-center rounded mb-10">
        Example1: {props.name}
        <Ex2 user={props.name} />
      </div>
    </>
  );
};

export default Example;
