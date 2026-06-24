import Home from "./Home";
import About from "./About"
import Contact from "./Contact";
import Homeclass from "./Homeclass";
import Aboutclass from "./Aboutclass";
import Contactclass from "./Contactclass";

function App() {
  return(
    <div>
     
       <h1>Welcome to react!</h1>
       <h3>Bye, See you😊</h3>
        <Home/>
        <Homeclass/>
        <About/>
        <Aboutclass/>
        <Contact/>
        <Contactclass/>
    </div>
  );
}

export default App;