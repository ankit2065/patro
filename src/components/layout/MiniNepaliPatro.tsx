

import { useState } from "react";


import {
  buildMonthGrid,
  monthName,
  shiftMonth,
  toNepaliDigits,
  todayBS,
} from "../../lib/nepaliDate";



const weekdays = ["आ", "सो", "मं", "बु", "बि", "शु", "श"];

function MiniNepaliPatro() {

  const today = todayBS();

  const [month, setMonth] = useState({
    year: today.year,
    month: today.month,
  });

  const calendar = buildMonthGrid(month.year, month.month);

  const previousMonth = shiftMonth(month, -1);
  const nextMonth = shiftMonth(month, 1);

  return (
    <div className="w-full max-w-xs bg-white p-4 rounded-lg shadow border">

      <div className="flex justify-between items-center mb-4">

        <h2 className="font-bold text-lg">
          {monthName(month.month, false, true)}{" "}
          {toNepaliDigits(month.year)}
        </h2>

        <div className="flex gap-2">

          <button
            onClick={() => previousMonth && setMonth(previousMonth)}
            disabled={!previousMonth}
            className="px-2 border rounded"
          >
            ←
          </button>

          <button
            onClick={() => nextMonth && setMonth(nextMonth)}
            disabled={!nextMonth}
            className="px-2 border rounded"
          >
            →
          </button>

        </div>
      </div>

     
      <div className="grid grid-cols-7 text-center mb-2">

        {weekdays.map((day) => (
          <div key={day} className="text-xs font-bold text-gray-600">
            {day}
          </div>
        ))}

      </div>

      <div className="grid grid-cols-7 gap-1">

        {calendar.cells.map((cell, index) => (

          <div
            key={index}
            className={`h-9 flex items-center justify-center rounded-full text-sm
              ${!cell.inMonth ? "text-gray-300" : ""}
              ${cell.isToday ? "bg-red-700 text-white font-bold" : ""}
              ${cell.inMonth && !cell.isToday && (index % 7 === 0 || index % 7 === 6)
                ? "text-red-600"
                : ""}
            `}
          >
            {toNepaliDigits(cell.bs.day)}
          </div>

        ))}

      </div>

    
      <div className="border-t mt-4 pt-3 text-center">

        <p className="text-xs text-gray-500">
          आजको मिति
        </p>

        <p className="text-sm font-bold text-red-700">
          {toNepaliDigits(today.day)}{" "}
          {monthName(today.month, true, true)}{" "}
          {toNepaliDigits(today.year)}
        </p>

      </div>

    </div>
  );
}

export default MiniNepaliPatro;
