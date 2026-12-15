const Card = (props) => {
  return (
    <>
      
        <div class="partner-box">
          <figure class="partner-img">
            <img src={props.img} alt="partner-img1" />
          </figure>
          <div class="partner-content">
            <h2>{props.heading}</h2>
            <p>
              {props.para}
            </p>
            <a href="#" class="more">
              {props.link}
            </a>
          </div>
        </div>
      
    </>
  );
};

export default Card;
