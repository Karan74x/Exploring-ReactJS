import profilePic2 from "./assets/BOND&BOOK.jpeg";
function Card2() {
  return (
    <div className="card">
      <img className="card-image" src={profilePic2} alt="Profile pic" />
      <h2 className="card-title"> Ronaldo</h2>
      <p className="card-text">Forza Horizon Player</p>
    </div>
  );
}

export default Card2;
