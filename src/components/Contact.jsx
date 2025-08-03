import React from "react";

const Contact = () => {
  return (
    <section className="p-10 bg-gray-900 min-h-screen flex flex-col justify-center">
      <h2 className="text-4xl font-extrabold mb-8 text-white text-center tracking-wide">
        Contact Us
      </h2>
      <form className="max-w-lg mx-auto space-y-6 bg-gray-800 p-8 rounded-lg shadow-lg">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full bg-gray-700 text-white placeholder-gray-400 border border-gray-600 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full bg-gray-700 text-white placeholder-gray-400 border border-gray-600 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          placeholder="Your Message"
          className="w-full bg-gray-700 text-white placeholder-gray-400 border border-gray-600 rounded-md p-3 h-36 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
        ></textarea>
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 transition-colors text-white font-semibold py-3 rounded-md shadow-md"
        >
          Send
        </button>
      </form>
    </section>
  );
};

export default Contact;
