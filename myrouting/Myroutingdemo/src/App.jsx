import { Route, Routes } from "react-router-dom"
import About from "./About"
import Home from "./Home"
import Contact from "./Contact"
import Navbar from "./Navbar"

export default function App() {
  return (
    <div>
      <h1>Kodnest technologies</h1>
      <Navbar/>
      <Routes>
        <Route path="/home" element = {<Home/>}></Route>
        <Route path="/about" element = {<About/>}></Route>
        <Route path="/contact" element = {<Contact/>}></Route>
      </Routes>
    </div>
  )
}
