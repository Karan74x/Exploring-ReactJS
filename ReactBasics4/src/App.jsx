const App = () => {
  const submitHandler = (e) => {
    e.preventDefault();
    console.log("Details", e);
  };

  return (
    <div>
      <form onSubmit={submitHandler}>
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
    </div>
  );
};

export default App;
