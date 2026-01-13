import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";

const HireMe = () => {
  const form = useRef();
  const [submitted, setSubmitted] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_8s0bm3b",  
        "template_z2aibg8", 
        form.current,
        "LINz_46njDLx1aWcD" 
      )
      .then(
        () => {
          setSubmitted(true); 
        },
        () => {
          alert("❌ Failed to send message. Please try again!");
        }
      );
  };

   return (
    <div className="min-h-screen flex items-center justify-center  px-4">
      <div className="bg-blue-100 shadow-2xl rounded-2xl p-8 w-full  max-w-2xl text-center ">
        {/* <h1 className="text-4xl font-[anzo] text-blue-900 mb-6">Hire Me</h1> */}

        {submitted ? (
          <div className="flex flex-col items-center justify-center py-10 bg-blue-100">
            <h2 className="text-3xl font-semibold text-black mb-4">
              Thank you!
            </h2>
            <p className="text-lg text-gray-700">
              Your details have been sent successfully. I’ll get back to you soon.
            </p>
          </div>
        ) : (
          // Form
          
          <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-4">
            <h1 className="text-5xl font-[anzo] text-blue-900 mb-6">Hire Me</h1>
            <input
              type="text"
              name="user_name"
              placeholder="Your Name"
              required
              className="border border-gray-300 rounded-lg p-3 focus:outline-none text-xl focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="text"
              name="company"
              placeholder="Company Name"
              required
              className="border border-gray-300 rounded-lg p-3 focus:outline-none text-xl focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="text"
              name="purpose"
              placeholder="Purpose of Contact"
              required
              className="border border-gray-300 rounded-lg p-3 focus:outline-none text-xl focus:ring-2 focus:ring-blue-400"
            />
            <textarea
              name="message"
              rows="4"
              placeholder="Your Message"
              required
              className="border border-gray-300 rounded-lg p-3 focus:outline-none text-xl focus:ring-2 focus:ring-blue-400"
            ></textarea>
            <button
              type="submit"
              className="bg-blue-900 text-white text-lg font-semibold py-3 rounded-lg hover:bg-blue-600 transition"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default HireMe;
