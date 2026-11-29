import "./Main.css";
import Card from "./Card.js";
//import Number from "./Number.js";

function Main(props) {
    console.log(props.db);
    return(
        <main>
            {/*`<h1>Introduction to React</h1>
            <p>React - framework for creating Single Page Application</p>
            <Number/>*/}
            {
                Object.keys(props.db).map(
                    element => {
                        return <Card key={element} person={props.db[element]}></Card>
                    }
                )
            }
        </main>
    )
}
export default Main;