 import React, { useState } from "react";

function Calculator() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => setInput("");
  const handleDelete = () => setInput((prev) => prev.slice(0, -1));

  const handleCalculate = () => {
    try {
      setInput(eval(input).toString()); // ⚠️ eval should be avoided in production
    } catch {
      setInput("Error");
    }
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen bg-[url('./calculator.jpg')] bg-no-repeat bg-center bg-fixed bg-cover font-sans">
      {/* Heading */}
      <h1 className="text-center text-[rgb(36,33,33)] drop-shadow-[2px_2px_5px_#000] mb-6">
        CALCULATOR APP
      </h1>

      {/* Display */}
      <div className="text-center mb-2.5">
        <input
          type="text"
          name="display"
          value={input}
          readOnly
          className="w-[260px] p-[15px] text-[24px] mb-5 rounded-[10px] border-none text-right bg-[#f0f0f0] shadow-[0_0_10px_rgba(0,0,0,0.3)]"
        />
      </div>

      {/* Row 1 */}
      <div className="text-center mb-2.5">
        <input
          type="button"
          value="AC"
          onClick={handleClear}
          className="w-[60px] h-[60px] text-[20px] m-[5px] rounded-[10px] bg-[#f39c12] text-[rgb(99,86,86)] shadow-[0_4px_#999] cursor-pointer hover:bg-[#e67e22] active:scale-95 active:shadow-[0_2px_#666] transition-transform duration-100"
        />
        <input
          type="button"
          value="DE"
          onClick={handleDelete}
          className="w-[60px] h-[60px] text-[20px] m-[5px] rounded-[10px] bg-[#f39c12] text-[rgb(99,86,86)] shadow-[0_4px_#999] cursor-pointer hover:bg-[#e67e22] active:scale-95 active:shadow-[0_2px_#666] transition-transform duration-100"
        />
        <input
          type="button"
          value="."
          onClick={() => handleClick(".")}
          className="w-[60px] h-[60px] text-[20px] m-[5px] rounded-[10px] bg-[#f39c12] text-[rgb(99,86,86)] shadow-[0_4px_#999] cursor-pointer hover:bg-[#e67e22] active:scale-95 active:shadow-[0_2px_#666] transition-transform duration-100"
        />
        <input
          type="button"
          value="/"
          onClick={() => handleClick("/")}
          className="w-[60px] h-[60px] text-[20px] m-[5px] rounded-[10px] bg-[#f39c12] text-[rgb(99,86,86)] shadow-[0_4px_#999] cursor-pointer hover:bg-[#e67e22] active:scale-95 active:shadow-[0_2px_#666] transition-transform duration-100"
        />
      </div>

      {/* Row 2 */}
      <div className="text-center mb-2.5">
        {["7", "8", "9"].map((num) => (
          <input
            key={num}
            type="button"
            value={num}
            onClick={() => handleClick(num)}
            className="w-[60px] h-[60px] text-[20px] m-[5px] rounded-[10px] bg-[#ffffffcc] shadow-[0_4px_#999] cursor-pointer active:scale-95 active:shadow-[0_2px_#666] transition-transform duration-100"
          />
        ))}
        <input
          type="button"
          value="*"
          onClick={() => handleClick("*")}
          className="w-[60px] h-[60px] text-[20px] m-[5px] rounded-[10px] bg-[#f39c12] text-[rgb(99,86,86)] shadow-[0_4px_#999] cursor-pointer hover:bg-[#e67e22] active:scale-95 active:shadow-[0_2px_#666] transition-transform duration-100"
        />
      </div>

      {/* Row 3 */}
      <div className="text-center mb-2.5">
        {["4", "5", "6"].map((num) => (
          <input
            key={num}
            type="button"
            value={num}
            onClick={() => handleClick(num)}
            className="w-[60px] h-[60px] text-[20px] m-[5px] rounded-[10px] bg-[#ffffffcc] shadow-[0_4px_#999] cursor-pointer active:scale-95 active:shadow-[0_2px_#666] transition-transform duration-100"
          />
        ))}
        <input
          type="button"
          value="-"
          onClick={() => handleClick("-")}
          className="w-[60px] h-[60px] text-[20px] m-[5px] rounded-[10px] bg-[#f39c12] text-[rgb(99,86,86)] shadow-[0_4px_#999] cursor-pointer hover:bg-[#e67e22] active:scale-95 active:shadow-[0_2px_#666] transition-transform duration-100"
        />
      </div>

      {/* Row 4 */}
      <div className="text-center mb-2.5">
        {["1", "2", "3"].map((num) => (
          <input
            key={num}
            type="button"
            value={num}
            onClick={() => handleClick(num)}
            className="w-[60px] h-[60px] text-[20px] m-[5px] rounded-[10px] bg-[#ffffffcc] shadow-[0_4px_#999] cursor-pointer active:scale-95 active:shadow-[0_2px_#666] transition-transform duration-100"
          />
        ))}
        <input
          type="button"
          value="+"
          onClick={() => handleClick("+")}
          className="w-[60px] h-[60px] text-[20px] m-[5px] rounded-[10px] bg-[#f39c12] text-[rgb(99,86,86)] shadow-[0_4px_#999] cursor-pointer hover:bg-[#e67e22] active:scale-95 active:shadow-[0_2px_#666] transition-transform duration-100"
        />
      </div>

      {/* Row 5 */}
      <div className="text-center mb-2.5">
        {["00", "0"].map((num) => (
          <input
            key={num}
            type="button"
            value={num}
            onClick={() => handleClick(num)}
            className="w-[60px] h-[60px] text-[20px] m-[5px] rounded-[10px] bg-[#ffffffcc] shadow-[0_4px_#999] cursor-pointer active:scale-95 active:shadow-[0_2px_#666] transition-transform duration-100"
          />
        ))}
        <input
          type="button"
          value="="
          onClick={handleCalculate}
          className="w-[125px] h-[60px] text-[20px] m-[5px] rounded-[10px] bg-[#27ae60] text-[rgb(20,13,13)] shadow-[0_4px_#999] cursor-pointer hover:bg-[#2ecc71] active:scale-95 active:shadow-[0_2px_#666] transition-transform duration-100"
        />
      </div>
    </div>
  );
}

export default Calculator;
