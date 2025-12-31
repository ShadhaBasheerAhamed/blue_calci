// src/App.jsx
import { useState } from 'react';
import './App.css';

function App() {
  const [result, setResult] = useState("");

  // Button click pannum podhu number add panna
  const handleClick = (e) => {
    setResult(result.concat(e.target.name));
  };

  // Clear button (AC) logic
  const clear = () => {
    setResult("");
  };

  // Backspace (C) logic - last number delete panna
  const backspace = () => {
    setResult(result.slice(0, -1));
  };

  // Calculation logic (=)
  const calculate = () => {
    try {
      // eval function math calculation panna help pannum
      setResult(eval(result).toString());
    } catch (err) {
      setResult("Error");
    }
  };

  return (
    <div className="calculator-container">
      {/* Screen / Display */}
      <div className="display">
        {result || "0"}
      </div>

      <div className="buttons">
        <button className="clear" onClick={clear} id="clear">AC</button>
        <button className="operator" onClick={backspace}>DEL</button>
        <button className="operator" name="/" onClick={handleClick}>&divide;</button>
        
        <button name="7" onClick={handleClick}>7</button>
        <button name="8" onClick={handleClick}>8</button>
        <button name="9" onClick={handleClick}>9</button>
        <button className="operator" name="*" onClick={handleClick}>&times;</button>
        
        <button name="4" onClick={handleClick}>4</button>
        <button name="5" onClick={handleClick}>5</button>
        <button name="6" onClick={handleClick}>6</button>
        <button className="operator" name="-" onClick={handleClick}>&ndash;</button>
        
        <button name="1" onClick={handleClick}>1</button>
        <button name="2" onClick={handleClick}>2</button>
        <button name="3" onClick={handleClick}>3</button>
        <button className="operator" name="+" onClick={handleClick}>+</button>
        
        <button name="0" onClick={handleClick}>0</button>
        <button name="." onClick={handleClick}>.</button>
        <button className="equal" onClick={calculate}>=</button>
      </div>
    </div>
  );
}

export default App;