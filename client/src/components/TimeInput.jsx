import React from "react";

const TimeInput = ({ label, time, setTime }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    let num = value.replace(/\D/g, ""); // only numbers

    if (name === "hours" && num > 12) num = "12";
    if (name === "minutes" && num > 59) num = "59";

    setTime((prev) => ({ ...prev, [name]: num }));
  };

  return (
    <div className="flex w-1/2 flex-col items-start gap-1">
      <label className="text-sm font-semibold" >{label}</label>
      <div className="flex items-center gap-2">
        <input
          type="text"
          name="hours"
          value={time.hours}
          onChange={handleChange}
          placeholder="HH"
          className="w-12 border border-gray-400 rounded-md text-center py-1 text-sm focus:outline-none focus:ring-1 focus:ring-black"
          maxLength={2}
        />
        <span>:</span>
        <input
          type="text"
          name="minutes"
          value={time.minutes}
          onChange={handleChange}
          placeholder="MM"
          className="w-12 border border-gray-400 rounded-md text-center py-1 text-sm focus:outline-none focus:ring-1 focus:ring-black"
          maxLength={2}
        />
        <select
          name="period"
          value={time.period}
          onChange={(e) =>
            setTime((prev) => ({ ...prev, period: e.target.value }))
          }
          className="border border-gray-400 rounded-md py-1 px-2 text-sm focus:outline-none focus:ring-1 focus:ring-black"
        >
          <option>AM</option>
          <option>PM</option>
        </select>
      </div>
    </div>
  );
};


export default TimeInput;