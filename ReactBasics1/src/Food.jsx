function Food() {
  const food1 = "Pizza";
  const food2 = "Salad";
  return (
    <ol>
      <li>Corn</li>
      <li>{food1.toUpperCase()}</li>
      <li>
        Length of {food2} : {food2.length}
      </li>
      <hr />
    </ol>
  );
}

export default Food;
