
import Header from "./components/Header"
import ResultBanner from "./components/ResultBanner"
import { languages } from "../languages"
import Choices from "./components/Choices"
import Blanks from "./components/Blanks"
import Keyboard from "./components/Keyboard"
import { useState } from "react"




function App() {
  

  return (
    <>
      <Header/>
      <ResultBanner/>
      <Choices/>
      <Blanks/>
      <Keyboard/>
    </>
  
  )
}
2
export default App
