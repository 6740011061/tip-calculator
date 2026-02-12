"use client";

import { useState } from "react";

export default function TipCalculator() {
  const [bill, setBill] = useState<number>(0);
  const [tipPercentage, setTipPercentage] = useState<number>(0);
  const [tipTotal, setTipTotal] = useState<number>(0);
  const [billTotal, setBillTotal] = useState<number>(0);

  const calculate = () => {
    const calculatedTip = (bill * tipPercentage) / 100;
    setTipTotal(calculatedTip);
    setBillTotal(bill + calculatedTip);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#FFF5F5]">
      <div className="bg-white p-10 rounded-[2rem] shadow-sm border border-orange-50 w-full max-w-4xl">
        <h1 className="text-3xl font-bold text-[#FF9E9E] mb-12 text-center">
          Tip Calculator
        </h1>

        <div className="grid grid-cols-2 gap-16">
          <div className="space-y-10">
            <div>
              <label className="block text-gray-500 text-sm font-medium mb-3 ml-1">
                Bill
              </label>
              <input
                type="number"
                placeholder="0.00"
                className="w-full p-5 bg-[#FFF9F9] border-none rounded-2xl text-2xl font-semibold text-gray-700 focus:ring-2 focus:ring-[#FFD1D1] outline-none transition-all"
                onChange={(e) => setBill(Number(e.target.value))}
              />
            </div>

            <div>
              <label className="block text-gray-500 text-sm font-medium mb-3 ml-1">
                Tip
              </label>
              <button
                onClick={() => setTipPercentage(5)}
                className={`w-full py-5 rounded-2xl text-xl font-bold transition-all duration-300 ${
                  tipPercentage === 5
                    ? "bg-[#FFBABA] text-white shadow-md scale-[1.02]"
                    : "bg-[#FFE4E4] text-[#FF9E9E] hover:bg-[#FFD1D1]"
                }`}
              >
                5 %
              </button>
            </div>

            <button
              onClick={calculate}
              className="w-full py-6 bg-[#FF9E9E] text-white text-2xl font-bold rounded-2xl shadow-lg shadow-red-100 hover:bg-[#FF8A8A] active:scale-95 transition-all"
            >
              Calculate
            </button>
          </div>

          <div className="flex flex-col justify-center space-y-8 bg-[#FFF9F9] p-8 rounded-[1.5rem]">
            <div className="flex justify-between items-center">
              <span className="text-gray-400 font-medium text-lg">Tip Total</span>
              <span className="text-3xl font-bold text-[#FF9E9E]">
                {tipTotal.toLocaleString()}
              </span>
            </div>

            <div className="h-[1px] bg-[#FFE4E4]"></div>

            <div className="flex justify-between items-center">
              <span className="text-gray-500 font-bold text-xl">Bill Total
              
              </span>
              <span className="text-5xl font-extrabold text-[#FF8A8A]">
                {billTotal.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}