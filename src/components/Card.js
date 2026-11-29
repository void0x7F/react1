import "./Card.css";

function Card(props) {
    return(
        <div className="card">
            <img src={props.person.photo}/> 
            <div className="name">{props.person.name} {props.person.surname}</div> 
            <div className="age">{props.person.age}</div>          
        </div>
    )
}
export default Card;