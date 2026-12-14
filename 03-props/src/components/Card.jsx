
const Card = (props) => {
  return (
    <>
      <div className="cards">
        <img src={props.img}></img>
        <h2>{props.name}</h2>
        <p>
          I am {props.age} years old.
        </p>
        <a href="#">{props.button}</a>
      </div>
    </>
  );
};

export default Card;

