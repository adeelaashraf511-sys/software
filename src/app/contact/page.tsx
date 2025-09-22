"use client";
import React from "react";

const ContactPage: React.FC = () => {
  return (
    <section className="max-w-4xl mx-auto px-6 py-20">
      <h1 className="text-4xl font-bold text-purple-600 mb-6">Contact Us</h1>
      <p className="text-gray-700 mb-8">
        Have a question or want to work with us? Fill out the form below.
      </p>

      <form className="bg-white shadow-lg rounded-2xl p-8 flex flex-col gap-6">
        <input
          type="text"
          placeholder="Your Name"
          className="border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="border border-gray-300 p-3 rounded-md focus:ring-2 focus:ring-blue-500"
        />
        <textarea
          placeholder="Your Message"
          className="border border-gray-300 p-3 rounded-md h-32 focus:ring-2 focus:ring-blue-500"
        ></textarea>
        <button
          type="submit"
          className="bg-purple-600 text-white py-3 rounded-lg font-medium hover:bg-purple-700 transition"
        >
          Send Message
        </button>
      </form>
    </section>
  );
};

export default ContactPage;
