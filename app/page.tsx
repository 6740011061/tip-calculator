"use client";

import { useState } from "react";

interface TipInputProps {
  setBill: (value: number) => void;
  tipPercentage: number;
  setTipPercentage: (value: number) => void;
  onCalculate: () => void;
}

function TipInput({ setBill, tipPercentage, setTipPercentage, onCalculate }: TipInputProps) {
  return (
    <div className="space-y-10">
      <div>
        <label className="block text-gray-500 text-sm font-medium mb-3 ml-1">Bill Amount</label>
        <input
          type="number"
          placeholder="0.00"
          className="w-full p-5 bg-#FFF9F9 border-none rounded-2xl text-2xl font-semibold text-gray-700 outline-none"
          onChange={(e) => setBill(Number(e.target.value))}
        />
      </div>

      <div>
        <label className="block text-gray-500 text-sm font-medium mb-3 ml-1">Tip Percentage</label>
        <div className="grid grid-cols-3 gap-2">
          {[5, 10, 15, 20, 25, 30].map((num) => (
            <button
              key={num}
              onClick={() => setTipPercentage(num)}
              className={`py-3 rounded-xl font-bold transition-all ${
                tipPercentage === num
                  ? "bg-#FFBABA text-white shadow-sm"
                  : "bg-#FFE4E4 text-#FF9E9E hover:bg-#FFD1D1"
              }`}
            >
              {num}%
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={onCalculate}
        className="w-full py-6 bg-#FF9E9E text-white text-2xl font-bold rounded-2xl shadow-lg hover:bg-#FF8A8A active:scale-95 transition-all"
      >
        Calculate
      </button>
    </div>
  );
}

interface TipResultProps {
  tipTotal: number;
  billTotal: number;
}

function TipResult({ tipTotal, billTotal }: TipResultProps) {
  return (
    <div className="flex flex-col justify-center space-y-8 bg-[#FFF9F9] p-8 rounded-[1.5rem]">
      <div className="flex justify-between items-center">
        <span className="text-gray-400 font-medium text-lg">Tip Total</span>
        <span className="text-3xl font-bold text-#FF9E9E">
          {tipTotal.toLocaleString()}
        </span>
      </div>

      <div className="h-[1px] bg-#FFE4E4"></div>

      <div className="flex justify-between items-center">
        <span className="text-gray-500 font-bold text-xl">Bill Total</span>
        <span className="text-5xl font-extrabold text-#FF8A8A">
          {billTotal.toLocaleString()}
        </span>
      </div>
    </div>
  );
}

export default function TipCalculator() {
  const [bill, setBill] = useState(0);
  const [tipPercentage, setTipPercentage] = useState(0);
  const [tipTotal, setTipTotal] = useState(0);
  const [billTotal, setBillTotal] = useState(0);

  const handleCalculate = () => {
    const calculatedTip = (bill * tipPercentage) / 100;
    setTipTotal(calculatedTip);
    setBillTotal(bill + calculatedTip);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-#FFF5F5 p-4">
      <div className="bg-white p-10 rounded-[2rem] shadow-sm border border-orange-50 w-full max-w-4xl">
        <h1 className="text-3xl font-bold text-#FF9E9E mb-12 text-center">
          Tip Calculator
        </h1>

        <div className="grid grid-cols-2 gap-16">
          <TipInput 
            setBill={setBill} 
            tipPercentage={tipPercentage} 
            setTipPercentage={setTipPercentage} 
            onCalculate={handleCalculate} 
          />
          <TipResult 
            tipTotal={tipTotal} 
            billTotal={billTotal} 
          />
        </div>
      </div>
    </div>
  );
}