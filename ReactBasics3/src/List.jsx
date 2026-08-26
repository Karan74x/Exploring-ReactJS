function List() {
  const cars = [
    { id: 1, name: "BMW", wheels: 4 },
    { id: 2, name: "Audi", wheels: 6 },
    { id: 3, name: "WagonR", wheels: 3 },
    { id: 4, name: "FZ", wheels: 5 },
    { id: 5, name: "FZ-FI-v3", wheels: 5 },
  ];
  // cars.sort((a, b) => a.name.localeCompare(b.name)); //Alphabetical order

  // cars.sort((a, b) => b.name.localeCompare(a.name)); //Reverse Alphabetical

  // cars.sort((a, b) => a.wheels - b.wheels); // Numeric
  // cars.sort((a, b) => b.wheels - a.wheels);  //Reverse Numeric

  const listItems = cars.map((car) => (
    <li key={car.id}>
      {car.name}: &nbsp;<b>{car.wheels}</b>
    </li>
  ));
  return <ol>{listItems}</ol>;
}
export default List;
