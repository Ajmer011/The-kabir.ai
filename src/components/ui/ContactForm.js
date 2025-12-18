"use client";

import { useState } from "react";

export default function ContactForm({
  withName = true,
  withPhone = true,
  withSubject = true,
  submitButtonText = "Submit",
}) {
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Sending...");
    setTimeout(() => setStatus("Message Sent Successfully!"), 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">

      {withName && (
        <div className="flex flex-col">
          <label className="font-medium">Name</label>
          <input
            type="text"
            required
            className="border p-3 rounded-md"
          />
        </div>
      )}

      {withPhone && (
        <div className="flex flex-col">
          <label className="font-medium">Phone</label>
          <input
            type="text"
            required
            className="border p-3 rounded-md"
          />
        </div>
      )}

      {withSubject && (
        <div className="flex flex-col">
          <label className="font-medium">Subject</label>
          <input
            type="text"
            required
            className="border p-3 rounded-md"
          />
        </div>
      )}

      <div className="flex flex-col">
        <label className="font-medium">Message</label>
        <textarea
          required
          className="border p-3 rounded-md h-32 resize-none"
        ></textarea>
      </div>

      <button
        type="submit"
        className="bg-[#c2634b] text-white py-3 rounded-lg hover:bg-[#a6533d] transition"
      >
        {submitButtonText}
      </button>

      <p className="text-center text-sm text-gray-700 mt-2">{status}</p>
    </form>
  );
}
