import profilePic from "./assets/bondonLaptop.jpeg";
function Card() {
  return (
    <div className="card">
      <img className="card-image" src={profilePic} alt="ProfilePicture" />
      <h2 className="card-title">Karan74x</h2>
      <p className="card-text">
        Just Exploring and implementing ReactJs Concepts
      </p>
    </div>
  );
}

export default Card;
