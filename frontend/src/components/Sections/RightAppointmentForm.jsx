// src/components/Sections/RightAppointmentForm.jsx

import { useState } from "react";

const RightAppointmentForm = () => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    problem: "",
    date: "",
  });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Appointment request submitted!");
  };

  return (
    <div className="bg-blue-700 rounded-lg p-6 text-white">
      <h3 className="text-center font-bold text-sm tracking-widest mb-5 uppercase">
        Book an Appointment
      </h3>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          name="name"
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
          className="w-full px-4 py-2.5 rounded text-gray-800 text-sm focus:outline-none"
        />

        <input
          name="phone"
          type="tel"
          placeholder="Mobile"
          value={form.phone}
          onChange={handleChange}
          required
          className="w-full px-4 py-2.5 rounded text-gray-800 text-sm focus:outline-none"
        />

        <select
          name="problem"
          value={form.problem}
          onChange={handleChange}
          required
          className="w-full px-4 py-2.5 rounded text-gray-500 text-sm focus:outline-none"
        >
          <option value="" disabled>
            Select Problem
          </option>
          <option value="knee">Knee Problem</option>
          <option value="shoulder">Shoulder Problem</option>
          <option value="hip">Hip Problem</option>
          <option value="other">Other</option>
        </select>

        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          className="w-full px-4 py-2.5 rounded text-gray-500 text-sm focus:outline-none"
        />

        <button
          type="submit"
          className="w-full bg-orange-500 hover:bg-orange-600 transition-colors text-white font-bold py-3 rounded text-sm tracking-widest uppercase"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default RightAppointmentForm;