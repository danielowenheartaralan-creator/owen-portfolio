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
      <section className="mx-auto max-w-3xl px-8 py-20">
        <p className="mb-3 tracking-widest text-[#6f4e37]">
          LET'S CONNECT
        </p>


        <h1 className="mb-5 text-4xl font-bold md:text-6xl">
          Let's Have a Coffee.
        </h1>


        <p className="mb-10 text-lg leading-8 text-[#6f4e37]">
          Have a project, idea, or opportunity to share?
          Feel free to send me a message!
        </p>


        <div className="mb-10 rounded-2xl bg-[#e8d5bd] p-8">
          <h2 className="mb-3 text-xl font-bold">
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
          className="rounded-2xl border border-[#e8d5bd] bg-white p-8 shadow-sm"
        >
          <h2 className="mb-6 text-2xl font-bold">
            Send Me a Message
          </h2>


          <label className="mb-2 block font-semibold">
            Your Name
          </label>


          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mb-5 w-full rounded-lg border border-[#c69c6d] p-3"
            placeholder="Enter your name"
          />


          <label className="mb-2 block font-semibold">
            Your Email
          </label>


          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mb-5 w-full rounded-lg border border-[#c69c6d] p-3"
            placeholder="Enter your email"
          />


          <label className="mb-2 block font-semibold">
            Your Message
          </label>


          <textarea
            required
            maxLength={500}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="mb-2 w-full rounded-lg border border-[#c69c6d] p-3"
            rows={5}
            placeholder="Write your message..."
          />


          <p className="mb-6 text-right text-sm text-[#6f4e37]">
            {message.length}/500 characters
          </p>


          <button
            type="submit"
            className="rounded-full bg-[#6f4e37] px-7 py-3 text-white hover:bg-[#3b2418]"
          >
            Send Message
          </button>


          {error && (
            <p className="mt-5 font-semibold text-red-700">
              {error}
            </p>
          )}


          {submitted && (
            <p className="mt-5 font-semibold text-green-700">
              Thank you! Your form passed validation successfully.
            </p>
          )}
        </form>
      </section>
    </main>
  );
}