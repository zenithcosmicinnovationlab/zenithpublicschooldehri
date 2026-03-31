"use client";

import { useState } from "react";

export default function EnquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [purpose, setPurpose] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
  
    const form = e.currentTarget;
    const formData = new FormData(form);
  
    const data = {
      purpose: formData.get("purpose"),
      name: formData.get("name"),
      phone: formData.get("phone"),
      child: formData.get("child"),
      class: formData.get("class"),
      message: formData.get("message"),
    };
  
    try {
      const res = await fetch("https://script.google.com/macros/s/AKfycbxEIh28ZAdfIypNIdJm2HVYwDv_jxNJbzvZC6kbboPb7Tz5dWwfboFMcNeylBOi_ig/exec", {
        method: "POST",
        body: JSON.stringify(data),
      });
  
      const result = await res.json();
  
      if (!result.success) throw new Error();
  
      // ✅ Reset everything properly
      form.reset();
      setPurpose("");
      setStatus("done");
  
      // ✅ Auto remove success message after 3 sec
      setTimeout(() => setStatus("idle"), 3000);
  
    } catch (err) {
      setStatus("error");
  
      // optional auto-hide error
      setTimeout(() => setStatus("idle"), 3000);
    }
  }

  {status === "done" && (
    <div className="rounded-lg bg-green-50 p-4 text-green-800">
      ✅ Enquiry submitted successfully!
    </div>
  )}
  
  {status === "error" && (
    <div className="rounded-lg bg-red-50 p-4 text-red-800">
      ❌ Something went wrong. Please try again.
    </div>
  )}

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">

      {/* PURPOSE */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Purpose *
        </label>
        <select
          name="purpose"
          required
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
          className="mt-1 w-full rounded-lg border px-4 py-2"
        >
          <option value="">Select purpose</option>
          <option value="admission">Student Admission</option>
          <option value="vacancy">Teaching Vacancy</option>
          <option value="business">Business Enquiry</option>
          <option value="other">Other</option>
        </select>
      </div>

      {/* COMMON FIELDS */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Name *
        </label>
        <input name="name" required className="mt-1 w-full border px-4 py-2 rounded-lg" />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">
          Phone *
        </label>
        <input name="phone" required className="mt-1 w-full border px-4 py-2 rounded-lg" />
      </div>

      {/* ADMISSION ONLY */}
      {purpose === "admission" && (
        <>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Child Name *
            </label>
            <input name="child" required className="mt-1 w-full border px-4 py-2 rounded-lg" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Class *
            </label>
            <select name="class" required className="mt-1 w-full border px-4 py-2 rounded-lg">
              <option value="">Select class</option>
              <option value="LKG">LKG</option>
              <option value="UKG">UKG</option>
              {[1,2,3,4,5,6,7,8].map(n => (
                <option key={n} value={n}>Class {n}</option>
              ))}
            </select>
          </div>
        </>
      )}

      {/* MESSAGE */}
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Message *
        </label>
        <textarea name="message" required rows={3} className="mt-1 w-full border px-4 py-2 rounded-lg" />
      </div>

      <button
  type="submit"
  disabled={status === "sending"}
  className="btn-primary w-full"
>
  {status === "sending" ? "Submitting..." : "Submit"}
</button>
    </form>
  );
}