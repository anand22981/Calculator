
import "./App.css";
import { useState } from "react";

function App() {

const[input, setInput] = useState("")

const addToInput = (value) =>{
  setInput((prev) => prev + value)
}

const clearInput =() =>setInput("")

const calculate =() =>{
  try {
    setInput(eval(input).toString())
  }catch{
    setInput("error")
  }
}
 
  return (
    <div className=" w-80 mx-auto border border-indigo-600  mt-4 mb-4 bg-gray-900 rounded-xl shadow-lg">
      <input className="w-full text-white mb-4 bg-gray-800 rounded-lg" readOnly value={input}/>

      <div className="grid text-white border border-yellow-600 grid-cols-4 gap-3">
        <button className="btn" onClick={clearInput} >C</button>
        <button className="btn" onClick={()=> addToInput("/")}>/</button>
        <button className="btn" onClick={()=> addToInput("*")}>*</button>
        <button className="btn" onClick={()=> addToInput("-")}>-</button>

        <button className="btn" onClick={()=> addToInput("7")}>7</button>
        <button className="btn" onClick={()=> addToInput("8")}>8</button>
        <button className="btn" onClick={()=> addToInput("9")}>9</button>
        <button className="btn" onClick={()=> addToInput("+")}>+</button>

        <button className="btn" onClick={()=> addToInput("4")}>4</button>
        <button className="btn" onClick={()=> addToInput("5")}>5</button>
        <button className="btn" onClick={()=> addToInput("6")}>6</button>
        <button className="btn" onClick={calculate} >=</button>

        <button className="btn" onClick={()=> addToInput("3")}>3</button>
        <button className="btn" onClick={()=> addToInput("2")}>2</button>
        <button className="btn" onClick={()=> addToInput("1")}>1</button>
      </div>
    </div>
  );
}

export default App;
