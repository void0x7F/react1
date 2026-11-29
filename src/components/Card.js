import "./Card.css";
import male from "../icons/male.png"
import female from "../icons/female.png"

function Card(props) {
    return(
        <div className="card">
            <img src={props.person.photo}/> 
            <div className="name">{props.person.name} {props.person.surname} {props.person.age}</div> 
            <img class="pol" src={props.person.pol === "male" ? male : female}/>   
        </div>
    )
}
export default Card;