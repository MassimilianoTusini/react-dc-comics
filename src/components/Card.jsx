
const Card = (props) => {
  return (
    <div className="comic-card">
      <img src={props.thumb} alt={props.series}/>
      <p>{props.series}</p>
    </div>
  );
};

export default Card;
