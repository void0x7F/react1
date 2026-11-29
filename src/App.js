import "./App.css";
import Header from "./components/Header.js";
import Nav from "./components/Nav.js"
import Main from "./components/Main.js";
import Footer from "./components/Footer.js";
import data from "./db.json";

function App() {
  let menu = {
    "Main": "/index",
    "Shop": "/shop",
    "News": "/news",
    "About": "/about",
    "Contacts": "/contacts",
  };
  let db = data.people;

  return (
    <div className="App">
      <Header />
      <Nav menu={menu}/>
      <Main db={db}/>
      <Footer />
    </div>
  );
}

export default App;