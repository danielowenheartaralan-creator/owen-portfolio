"use client";
import { useState } from "react";


export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e) {
  e.preventDefault();


  setSubmitted(false);
  setError("");


  if (!name.trim() || !email.trim() || !message.trim()) {
    setError("Please fill in all fields.");
    return;
  }


  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


  if (!emailPattern.test(email)) {
    setError("Please enter a valid email address.");
    return;
  }


  setSubmitted(true);
  setName("");
  setEmail("");
  setMessage("");
}


  return (
    <main className="min-h-screen bg-[#f7efe3] text-[#3b2418]">


      <section className="max-w-3xl mx-auto px-8 py-20">
        <p className="mb-3 tracking-widest text-[#6f4e37]">
          LET'S CONNECT
        </p>


        <h1 className="text-4xl md:text-6xl font-bold mb-5">
          Let's Have a Coffee.
        </h1>


        <p className="text-lg leading-8 text-[#6f4e37] mb-10">
          Have a project, idea, or opportunity to share?
          Feel free to send me a message!
        </p>


        <div className="rounded-2xl bg-[#e8d5bd] p-8 mb-10">
          <h2 className="text-xl font-bold mb-3">
            Contact Information
          </h2>


          <p>
            Email:{" "}
            <a
              href="mailto:danielowenheart.aralan@hcdc.edu.ph"
              className="underline"
            >
              danielowenheart.aralan@hcdc.edu.ph
            </a>
          </p>
        </div>


        <form
          onSubmit={handleSubmit}
          className="rounded-2xl bg-white border border-[#e8d5bd] p-8 shadow-sm"
        >
          <h2 className="text-2xl font-bold mb-6">
            Send Me a Message
          </h2>


          <label className="block mb-2 font-semibold">
            Your Name
          </label>


          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-[#c69c6d] rounded-lg p-3 mb-5"
            placeholder="Enter your name"
          />


          <label className="block mb-2 font-semibold">
            Your Email
          </label>


          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-[#c69c6d] rounded-lg p-3 mb-5"
            placeholder="Enter your email"
          />


          <label className="block mb-2 font-semibold">
            Your Message
          </label>


          <textarea
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full border border-[#c69c6d] rounded-lg p-3 mb-6"
            rows="5"
            placeholder="Write your message..."
          />


          <button
            type="submit"
            className="rounded-full bg-[#6f4e37] px-7 py-3 text-white hover:bg-[#3b2418]"
          >
            Send Message
          </button>

          {error && (
          <p className="mt-5 text-red-700 font-semibold">
           {error}
         </p>
          )}


          {submitted && (
            <p className="mt-5 text-green-700 font-semibold">
              Thank you! Your form passed validation successfully.
           </p>
          )}

          
          
        </form>
      </section>
    </main>
  );
}